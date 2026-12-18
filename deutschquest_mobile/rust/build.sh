set -eu
NDK="${ANDROID_HOME:-$HOME/Library/Android/sdk}/ndk/28.2.13676358/toolchains/llvm/prebuilt/darwin-x86_64/bin"
for a in aarch64 x86_64; do
 abi=$a
 if [ "$a" = aarch64 ]; then abi=arm64-v8a; fi
 dst=android/app/src/main/jniLibs/$abi
 mkdir -p "$dst"
 rustc rust/lib.rs --crate-type cdylib --target "$a-linux-android" -O -C panic=abort -C linker="$NDK/${a}-linux-android24-clang" -C link-arg=-Wl,-z,max-page-size=16384 -C strip=symbols -o "$dst/libquest.so"
done
