"""Build SCRIPT.md from script.txt + the shot notes below. Usage: build_script_md.py <dir with 01.wav, 02.wav, ...>"""
import glob, os, sys
import soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
VIEWER_PAUSE = 5.0  # silent "take five seconds" after shot 12
# part heading (or None), place, what is on screen, sound
SHOTS = [
    ("১. সংকট", "শহর, রাত", "হেলে পড়া ঘড়ি টাওয়ার, নিচে ছোট ছোট ঘরে আলো। ক্যামেরা নিচ থেকে ওপরে ওঠে।", "বাতাস, কাঠের চাপা ক্যাঁচক্যাঁচ"),
    (None, "শহর, বিকেল", "টাওয়ারের ছবি আঁকছে শিল্পী, বাচ্চারা টাওয়ারের মতো হেলে দাঁড়িয়ে হাসছে।", "হালকা সুর"),
    (None, "ঘড়িঘর", "বিশাল পেন্ডুলাম দেয়ালে ঘষা খায়, ঘড়ির কাঁটা থামে।", "ঘষার শব্দ, তারপর হঠাৎ নীরবতা"),
    (None, "মাটির কাটা দৃশ্য", "কালো মেঘ, প্রথম বৃষ্টির ফোঁটা। ক্যামেরা মাটির নিচে নেমে নরম কাদা দেখায়।", "দূরের মেঘের ডাক"),
    ("২. বিশেষজ্ঞদের দুই ব্যর্থতা", "টাওয়ারের গোড়া", "Vane দক্ষিণ দিকে আঙুল দেখায়, শ্রমিকরা গাড়ি গাড়ি পাথর ঢালে।", "পাথর পড়ার শব্দ"),
    (None, "মাটির কাটা দৃশ্য", "পাথর কাদায় ডোবে, টাওয়ার আরও হেলে। কোণের মাপ বাড়ে।", "ভারী গম্ভীর শব্দ"),
    (None, "টাওয়ারের গোড়া", "উত্তর দিকে মোটা শিকল, শ্রমিকরা পুরোনো পাথরের পথ কাটছে। ফাটল ধরে।", "হাতুড়ি, শিকল"),
    (None, "শহর, রাত", "টাওয়ার ঝাঁকুনি খায়, ঘণ্টা নিজে নিজে দোলে, মানুষ দৌড়ায়।", "একটা ঘণ্টা, তারপর নীরবতা"),
    ("৩. Helion-এর প্রবেশ", "Helion-এর বাড়ি", "দরজায় টোকা। আগুনের পাশে Helion মাথা তোলে।", "তিনটা টোকা, আগুনের চড়চড়"),
    (None, "Study room", "ভেজা কাপড়ে Nell। Helion থুতনিতে হাত দিয়ে ভাবে (thinking pose)।", "বৃষ্টি, আগুন"),
    (None, "টাওয়ার, উত্তর দিক", "লোহার ওজন স্তূপ হয়, সবাই হাততালি দেয়। Helion হাসে না। বৃষ্টি নামে।", "হাততালি মিলিয়ে বৃষ্টি"),
    ("৪. দর্শকের পালা", "মাটির কাটা দৃশ্য", "টাওয়ার, LOW SIDE আর HIGH SIDE লেখা। তারপর ৫ সেকেন্ডের countdown।", "৫ বার টিকটিক"),
    ("৫. সূত্র", "নদীর পাড়", "হেলে পড়া বালির দুর্গ। ছেলেটা চামচ দিয়ে উঁচু পাশের নিচ থেকে বালি তোলে, দুর্গ সোজা হয়।", "নদীর পানি, নরম সুর"),
    (None, "নদীর পাড়", "**SIGNATURE:** Helion মাথা তোলে, এক আঙুল উঁচু, হালকা হাসি।", "সেই নরম ঘণ্টা"),
    ("৬. সমাধান, আর Helion-এর ভুল", "টাওয়ারের গোড়া", "Vane রেগে লাল, Helion শান্তভাবে একটা চামচ তুলে ধরে।", "সুর থামে"),
    (None, "মাটির কাটা দৃশ্য, রাত", "বাঁকা সুড়ঙ্গ, এক চামচ কাদা বের হয়। ওলনের সুতা ভুল দিকে সরে।", "সুতার টান, থমকে যাওয়া"),
    (None, "টাওয়ারের গোড়া", "Helion চমকে ওঠে, drill-এ লেগে থাকা কাদার দাগ দেখে। ছবিতে মাঝখানটা লাল হয়।", "হৃৎস্পন্দন"),
    (None, "টাওয়ারের গোড়া", "Drill একদম কিনারায়। চামচ, অপেক্ষা, চামচ। রাত থেকে দিন, দিন থেকে রাত।", "তালে তালে drill"),
    (None, "ঘড়িঘর, ভোর", "আলো ঢোকে, পেন্ডুলাম আবার দোলে। Nell কেঁদে হাসে।", "টিক, টক, পুরো সুর"),
    (None, "শহর, ভোর", "টাওয়ার এখনো একটু হেলে, নিচে সবাই ঘরে ফেরে। Helion কোট ঠিক করে চলে যায়।", "সকালের ঘণ্টা"),
    ("৭. সত্যি ঘটনা", "Lantern Archive", "Helion বই খোলে, পাতায় Pisa-র টাওয়ারের আঁকা ছবি। লেখা: 1990, 5.5°।", "পাতা ওল্টানো"),
    (None, "বইয়ের পাতা", "আঁকা ছবিতে সীসার ওজন, তারপর কাটা পথ। টাওয়ার ভুল দিকে নড়ে।", "হালকা উত্তেজনা"),
    (None, "বইয়ের পাতা", "উত্তর দিকে বাঁকা drill, মাটি বের হয়। লেখা: ~70 tonnes, ~0.5°।", "পেন্সিলের আঁচড়"),
    (None, "বইয়ের পাতা", "টাওয়ারের দরজা খোলে, এখনো হেলে আছে। লেখা: December 2001।", "আশার সুর"),
    ("৮. শেষ", "Study room", "Helion আগুনের পাশে, হাতে সেই চামচ।", "আগুন"),
    (None, "Study room", "Helion দর্শকের দিকে আঙুল তোলে। টেবিলে মানচিত্র, তাতে লাল দাগ।", "শেষ ঘণ্টা"),
]


def clock(seconds: float) -> str:
    return f"{int(seconds // 60)}:{int(seconds % 60):02d}"


def main(wav_dir: str) -> None:
    lines = [x.strip() for x in open(os.path.join(HERE, "script.txt"), encoding="utf-8") if x.strip()]
    wavs = sorted(glob.glob(os.path.join(wav_dir, "[0-9][0-9].wav")))
    if not len(lines) == len(wavs) == len(SHOTS):
        sys.exit(f"count mismatch: {len(lines)} lines, {len(wavs)} wavs, {len(SHOTS)} shots")
    out, t = [], 0.0
    for i, (line, wav, (part, place, screen, sound)) in enumerate(zip(lines, wavs, SHOTS), 1):
        length = sf.info(wav).duration + (VIEWER_PAUSE if i == 12 else 0)
        if part:
            out.append(f"\n## {part}\n")
        out.append(f"**S{i:02d} · {clock(t)}–{clock(t + length)} · {place}**\n\n> {line}\n\n- **পর্দায়:** {screen}\n- **শব্দ:** {sound}\n")
        t += length
    head = open(os.path.join(HERE, "script_head.md"), encoding="utf-8").read().replace("{{TOTAL}}", clock(t))
    tail = open(os.path.join(HERE, "script_tail.md"), encoding="utf-8").read()
    open(os.path.join(HERE, "SCRIPT.md"), "w", encoding="utf-8").write(head + "\n".join(out) + "\n" + tail)
    print("total", clock(t))


if __name__ == "__main__":
    main(sys.argv[1])
