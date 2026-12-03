#!/usr/bin/env bash
# Installs Blender 5.3.0 (Linux x64, checksum-verified) + GL libs for headless EEVEE/Cycles rendering.
set -e; V=5.3.0; [ -x /opt/blender-$V-linux-x64/blender ] && { blender --version | head -1; exit 0; }
apt-get update -qq && apt-get install -y -qq libegl1 libgl1 libgles2 libegl-mesa0 mesa-vulkan-drivers libxkbcommon0 libsm6 libxi6 libxxf86vm1 libxfixes3 libxrender1 >/dev/null
T=$(mktemp -d); cd $T; curl -sSL -o b.tar.xz https://download.blender.org/release/Blender5.3/blender-$V-linux-x64.tar.xz
curl -s https://download.blender.org/release/Blender5.3/blender-$V.sha256 | grep linux-x64 | awk '{print $1"  b.tar.xz"}' | sha256sum -c
tar -xf b.tar.xz -C /opt && ln -sf /opt/blender-$V-linux-x64/blender /usr/local/bin/blender && rm -rf $T && blender --version | head -1
