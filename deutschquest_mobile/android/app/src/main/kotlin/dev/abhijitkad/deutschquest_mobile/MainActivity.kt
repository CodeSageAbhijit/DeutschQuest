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
