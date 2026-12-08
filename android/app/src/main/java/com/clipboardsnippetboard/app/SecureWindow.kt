package com.clipboardsnippetboard.app

import android.app.Activity
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.os.PersistableBundle
import android.view.WindowManager

/**
 * Remembers whether app lock is on and applies FLAG_SECURE, which blanks the
 * app in the recent-apps view and blocks screenshots. Stored natively so each
 * activity can apply it in onCreate, before anything is drawn.
 */
object SecureWindow {
    private const val PREFS = "snippy_secure_window"
    private const val KEY = "secure"

    fun isSecure(context: Context): Boolean =
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getBoolean(KEY, false)

    fun setSecure(context: Context, secure: Boolean) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(KEY, secure).apply()
    }

    fun apply(activity: Activity, secure: Boolean = isSecure(activity)) {
        if (secure) activity.window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        else activity.window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
    }

    /**
     * Puts [clip] on the clipboard. With app lock on, it is marked sensitive so
     * Android 13+ hides the content in its "copied" preview and keyboard suggestions.
     */
    fun copy(context: Context, clip: ClipData) {
        if (isSecure(context)) {
            clip.description.extras = PersistableBundle().apply {
                // ClipDescription.EXTRA_IS_SENSITIVE (API 33); the key is honoured by older
                // Android 12 builds and keyboards too, so set it on every version.
                putBoolean("android.content.extra.IS_SENSITIVE", true)
            }
        }
        val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        cm.setPrimaryClip(clip)
    }
}
