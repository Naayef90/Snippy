package com.clipboardsnippetboard.app

import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import androidx.core.content.FileProvider
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.ReadableMap
import java.io.File

class LaunchActivityModule(
    private val reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "LaunchActivity"

    @ReactMethod
    fun openCopyChoice(data: ReadableMap) {
        val intent = Intent(reactContext, CopyChoiceActivity::class.java).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            putExtra("title",    data.getString("title")    ?: "")
            putExtra("content",  data.getString("content")  ?: "")
            putExtra("imageUri", data.getString("imageUri") ?: "")
            // Translated UI text and direction come from JS, so the popup
            // follows the in-app language choice rather than the phone's.
            if (data.hasKey("strings")) {
                val strings = data.getMap("strings")
                val bundle = android.os.Bundle()
                strings?.toHashMap()?.forEach { (k, v) -> bundle.putString(k, v?.toString()) }
                putExtra("strings", bundle)
            }
            if (data.hasKey("rtl")) putExtra("rtl", data.getBoolean("rtl"))
            if (data.hasKey("type")) putExtra("type", data.getString("type"))
            putStringArrayListExtra("shareApps", stringList(data, "shareApps"))
            putStringArrayListExtra("dropsTextPackages", stringList(data, "dropsTextPackages"))
        }
        reactContext.startActivity(intent)
    }

    /** App lock on: hide the app from recents and screenshots (FLAG_SECURE). */
    @ReactMethod
    fun setSecure(secure: Boolean) {
        SecureWindow.setSecure(reactContext, secure)
        val activity = currentActivity ?: return
        activity.runOnUiThread { SecureWindow.apply(activity, secure) }
    }

    /** Opens Snippy itself on a deep link (widget tap while locked). */
    @ReactMethod
    fun openApp(url: String) {
        val intent = Intent(Intent.ACTION_VIEW, android.net.Uri.parse(url)).apply {
            setPackage(reactContext.packageName)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        try { reactContext.startActivity(intent) } catch (_: Exception) { }
    }

    /** Copies text; marked sensitive while app lock is on (see SecureWindow.copy). */
    @ReactMethod
    fun copyText(text: String, promise: Promise) {
        try {
            SecureWindow.copy(reactContext, android.content.ClipData.newPlainText("snippet", text))
            promise.resolve(null)
        } catch (e: Exception) {
            promise.reject("copy_failed", e)
        }
    }

    /** Short chime after saving a snippet. Silent when the phone is on silent or vibrate. */
    @ReactMethod
    fun playSaveSound() {
        try {
            val audio = reactContext.getSystemService(Context.AUDIO_SERVICE) as AudioManager
            if (audio.ringerMode != AudioManager.RINGER_MODE_NORMAL) return
            val attrs = AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ASSISTANCE_SONIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build()
            val player = MediaPlayer.create(reactContext, R.raw.snippet_saved, attrs, audio.generateAudioSessionId())
                ?: return
            player.setOnCompletionListener { it.release() }
            player.start()
        } catch (_: Exception) { }
    }

    /** Sends Snippy to the background, e.g. after an unlock-and-copy from the widget. */
    @ReactMethod
    fun moveToBack() {
        currentActivity?.moveTaskToBack(true)
    }

    private fun stringList(data: ReadableMap, key: String): ArrayList<String> {
        if (!data.hasKey(key)) return arrayListOf()
        val arr = data.getArray(key) ?: return arrayListOf()
        return ArrayList((0 until arr.size()).mapNotNull { arr.getString(it) })
    }

    /**
     * For the snippet form: which of the given apps are installed, with their
     * own name and icon (PNG, base64). Packages must be in the manifest's <queries>.
     */
    @ReactMethod
    fun getInstalledApps(packages: ReadableArray, promise: Promise) {
        try {
            val sizePx = (48 * reactContext.resources.displayMetrics.density).toInt()
            val out = Arguments.createArray()
            for (i in 0 until packages.size()) {
                val pkg = packages.getString(i) ?: continue
                val app = ShareTargets.find(reactContext, pkg) ?: continue
                out.pushMap(Arguments.createMap().apply {
                    putString("package", app.packageName)
                    putString("label", app.label)
                    putString("icon", ShareTargets.iconPngBase64(app.icon, sizePx))
                })
            }
            promise.resolve(out)
        } catch (e: Exception) {
            promise.reject("E_APPS", e)
        }
    }

    /** Restarts the app process, used after a language change flips RTL/LTR. */
    @ReactMethod
    fun restartApp() {
        val launch = reactContext.packageManager
            .getLaunchIntentForPackage(reactContext.packageName) ?: return
        val restart = Intent.makeRestartActivityTask(launch.component)
        reactContext.startActivity(restart)
        Runtime.getRuntime().exit(0)
    }

    @ReactMethod
    fun shareSnippet(data: ReadableMap) {
        val chooserTitle = if (data.hasKey("chooserTitle")) data.getString("chooserTitle") ?: "Share via" else "Share via"
        val content  = data.getString("content")  ?: ""
        val imageUri = data.getString("imageUri") ?: ""
        try {
            val intent = Intent(Intent.ACTION_SEND).apply {
                if (imageUri.isNotBlank()) {
                    type = "image/*"
                    val file = File(imageUri.removePrefix("file://"))
                    val uri = FileProvider.getUriForFile(
                        reactContext, "${reactContext.packageName}.fileprovider", file
                    )
                    putExtra(Intent.EXTRA_STREAM, uri)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                } else {
                    type = "text/plain"
                }
                if (content.isNotBlank()) putExtra(Intent.EXTRA_TEXT, content)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            val chooser = Intent.createChooser(intent, chooserTitle).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            reactContext.startActivity(chooser)
        } catch (_: Exception) { }
    }
}
