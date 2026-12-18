package dev.abhijitkad.deutschquest_mobile

import android.media.MediaPlayer
import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import java.io.File

class MainActivity : FlutterActivity() {
    private var player: MediaPlayer? = null
    override fun configureFlutterEngine(engine: FlutterEngine) {
        super.configureFlutterEngine(engine)
        MethodChannel(engine.dartExecutor.binaryMessenger, "quest/identity").setMethodCallHandler { call, result ->
            if (call.method != "derive") { result.notImplemented(); return@setMethodCallHandler }
            val args = call.arguments as List<*>
            kotlin.concurrent.thread {
                try {
                    val salt = android.util.Base64.decode(args[1] as String, android.util.Base64.NO_WRAP)
                    val spec = javax.crypto.spec.PBEKeySpec((args[0] as String).toCharArray(),salt,600000,256)
                    val hash = try {
                        javax.crypto.SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256").generateSecret(spec).encoded
                    } finally { spec.clearPassword() }
                    val encoded = android.util.Base64.encodeToString(hash, android.util.Base64.NO_WRAP)
                    hash.fill(0)
                    runOnUiThread { result.success(encoded) }
                } catch (_:Exception) {runOnUiThread { result.error("derive","Password verification unavailable",null) }}
            }
        }
        MethodChannel(engine.dartExecutor.binaryMessenger, "quest/playback").setMethodCallHandler { call, result ->
            if (call.method != "play") { result.notImplemented(); return@setMethodCallHandler }
            val file = File(cacheDir, "shadow.wav")
            if (call.arguments != file.absolutePath || !file.isFile) { result.error("missing","No recording",null); return@setMethodCallHandler }
            try {
                player?.release()
                player = MediaPlayer()
                player?.apply {
                    setDataSource(file.absolutePath)
                    setOnCompletionListener { it.release(); player=null }
                    prepare()
                    start()
                }
                result.success(null)
            } catch (_:Exception) { player?.release(); player=null; result.error("audio","Playback unavailable",null) }
        }
    }
    override fun onStop() { player?.release(); player=null; super.onStop() }
}
