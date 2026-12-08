package com.clipboardsnippetboard.app

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.content.res.ColorStateList
import android.content.res.Configuration
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.net.Uri
import android.os.Bundle
import android.text.TextUtils
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import java.io.File

class CopyChoiceActivity : AppCompatActivity() {

    /** Material 3 roles, the same seed (#6750A4) as the app's theme (src/utils/theme.ts). */
    private class Palette(
        val dialog: Int,        // surfaceContainerHigh
        val item: Int,          // surfaceContainerLow
        val onSurface: Int,
        val onSurfaceVariant: Int,
        val primary: Int,
        val tonal: Int,         // secondaryContainer
        val onTonal: Int,       // onSecondaryContainer
        val outline: Int,       // outlineVariant
    )

    private val light = Palette(
        dialog = Color.parseColor("#ECE6F0"),
        item = Color.parseColor("#F7F2FA"),
        onSurface = Color.parseColor("#1D1B20"),
        onSurfaceVariant = Color.parseColor("#49454F"),
        primary = Color.parseColor("#6750A4"),
        tonal = Color.parseColor("#E8DEF8"),
        onTonal = Color.parseColor("#1D192B"),
        outline = Color.parseColor("#CAC4D0"),
    )

    private val dark = Palette(
        dialog = Color.parseColor("#2B2930"),
        item = Color.parseColor("#1D1B20"),
        onSurface = Color.parseColor("#E6E0E9"),
        onSurfaceVariant = Color.parseColor("#CAC4D0"),
        primary = Color.parseColor("#D0BCFF"),
        tonal = Color.parseColor("#4A4458"),
        onTonal = Color.parseColor("#E8DEF8"),
        outline = Color.parseColor("#49454F"),
    )

    private lateinit var c: Palette

    private var strings: Bundle? = null

    /** Translated text passed from JS; falls back to English. */
    private fun str(key: String, fallback: String): String =
        strings?.getString(key)?.takeIf { it.isNotBlank() } ?: fallback

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        SecureWindow.apply(this)
        window?.setLayout(
            android.view.WindowManager.LayoutParams.MATCH_PARENT,
            android.view.WindowManager.LayoutParams.MATCH_PARENT
        )

        // Follows the system light/dark setting, like the app.
        val night = (resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) ==
            Configuration.UI_MODE_NIGHT_YES
        c = if (night) dark else light

        val title    = intent.getStringExtra("title")    ?: ""
        val content  = intent.getStringExtra("content")  ?: ""
        val imageUri = intent.getStringExtra("imageUri") ?: ""
        strings = intent.getBundleExtra("strings")
        val root = buildRoot(title, content, imageUri)
        root.layoutDirection =
            if (intent.getBooleanExtra("rtl", false)) View.LAYOUT_DIRECTION_RTL else View.LAYOUT_DIRECTION_LTR
        setContentView(root)
    }

    // ── Layout helpers ──────────────────────────────────────────────────────

    private fun dp(v: Float) = TypedValue.applyDimension(
        TypedValue.COMPLEX_UNIT_DIP, v, resources.displayMetrics
    ).toInt()

    private fun sp(v: Float) = TypedValue.applyDimension(
        TypedValue.COMPLEX_UNIT_SP, v, resources.displayMetrics
    )

    private fun roundRect(color: Int, radiusDp: Float): GradientDrawable =
        GradientDrawable().apply {
            setColor(color)
            cornerRadius = dp(radiusDp).toFloat()
        }

    /** Background with the M3 pressed state layer (onSurface at 10%). */
    private fun pressable(color: Int, radiusDp: Float): RippleDrawable {
        val ripple = ColorStateList.valueOf((c.onSurface and 0x00FFFFFF) or 0x1A000000)
        return RippleDrawable(ripple, roundRect(color, radiusDp), roundRect(Color.BLACK, radiusDp))
    }

    private fun icon(res: Int, color: Int, sizeDp: Float) = ImageView(this).apply {
        setImageDrawable(ContextCompat.getDrawable(this@CopyChoiceActivity, res))
        imageTintList = ColorStateList.valueOf(color)
        layoutParams = LinearLayout.LayoutParams(dp(sizeDp), dp(sizeDp))
    }

    private fun matchWrap(): LinearLayout.LayoutParams = LinearLayout.LayoutParams(
        LinearLayout.LayoutParams.MATCH_PARENT,
        LinearLayout.LayoutParams.WRAP_CONTENT
    )

    // ── UI construction ─────────────────────────────────────────────────────

    private fun buildRoot(title: String, content: String, imageUri: String): FrameLayout {
        val root = FrameLayout(this).apply {
            layoutParams = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
            setBackgroundColor(Color.parseColor("#52000000")) // M3 scrim, 32%
            setOnClickListener { finish() }
        }

        // M3 dialog: centred, 28dp corners, 24dp padding.
        val dialog = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            background = roundRect(c.dialog, 28f)
            elevation = dp(6f).toFloat()
            setPadding(dp(24f), dp(24f), dp(24f), dp(16f))
            isClickable = true // taps inside don't dismiss
        }

        // Title
        dialog.addView(TextView(this).apply {
            text = title.ifBlank { str("fallbackTitle", "Copy as…") }
            setTextColor(c.onSurface)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(22f))
            maxLines = 2
            ellipsize = TextUtils.TruncateAt.END
            textAlignment = View.TEXT_ALIGNMENT_VIEW_START
            layoutParams = matchWrap().apply { bottomMargin = dp(8f) }
        })

        // Supporting text
        dialog.addView(TextView(this).apply {
            text = str("subtitle", "Choose what to copy to clipboard")
            setTextColor(c.onSurfaceVariant)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(14f))
            textAlignment = View.TEXT_ALIGNMENT_VIEW_START
            layoutParams = matchWrap().apply { bottomMargin = dp(16f) }
        })

        val type = intent.getStringExtra("type") ?: "both"
        val hasText = type != "image" && content.isNotBlank()
        val hasImage = type != "text" && imageUri.isNotBlank()
        val shareApps = intent.getStringArrayListExtra("shareApps") ?: arrayListOf()

        val rows = mutableListOf<View>()
        if (hasText) rows += buildOption(R.drawable.ic_popup_text, str("copyText", "Copy Text"), str("copyTextDesc", "Copy the text content only")) {
            copyText(content); toast(str("textCopied", "Text copied!")); finish()
        }
        if (hasImage) rows += buildOption(R.drawable.ic_popup_image, str("copyImage", "Copy Image"), str("copyImageDesc", "Copy the image only")) {
            copyImage(imageUri); finish()
        }
        // Snippets without chosen apps keep the generic Share row; with apps,
        // the app tiles below (ending in "More…") replace it.
        if (shareApps.isEmpty()) rows += buildOption(R.drawable.ic_popup_share, str("share", "Share…"), str("shareDesc", "Text + Image via share sheet")) {
            shareSnippet(content, imageUri); finish()
        }
        rows.forEachIndexed { i, row ->
            (row.layoutParams as LinearLayout.LayoutParams).topMargin = if (i == 0) 0 else dp(8f)
            dialog.addView(row)
        }

        if (shareApps.isNotEmpty()) {
            val dropsText = (intent.getStringArrayListExtra("dropsTextPackages") ?: arrayListOf()).toSet()
            val installed = shareApps.mapNotNull { ShareTargets.firstInstalled(this, it) }
            dialog.addView(buildAppRow(installed, if (hasText) content else "", if (hasImage) imageUri else "", dropsText))
        }

        // Actions: one text button, end-aligned.
        val actions = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.END
            layoutParams = matchWrap().apply { topMargin = dp(16f) }
        }
        actions.addView(TextView(this).apply {
            text = str("cancel", "Cancel")
            setTextColor(c.primary)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(14f))
            typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
            gravity = Gravity.CENTER
            minWidth = dp(64f)
            setPadding(dp(12f), 0, dp(12f), 0)
            background = pressable(Color.TRANSPARENT, 20f)
            layoutParams = LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, dp(40f))
            setOnClickListener { finish() }
        })
        dialog.addView(actions)

        // Scrolls on very small screens; width capped like an M3 dialog (max 560dp).
        val scroller = ScrollView(this).apply {
            isFillViewport = false
            isVerticalScrollBarEnabled = false
            addView(dialog)
        }
        val screenW = resources.displayMetrics.widthPixels
        val width = minOf(screenW - dp(48f), dp(400f))
        root.addView(scroller, FrameLayout.LayoutParams(
            width,
            FrameLayout.LayoutParams.WRAP_CONTENT,
            Gravity.CENTER
        ).apply { topMargin = dp(24f); bottomMargin = dp(24f) })

        return root
    }

    private fun buildOption(
        iconRes: Int,
        label: String,
        desc: String,
        onClick: () -> Unit
    ): LinearLayout {
        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            layoutParams = matchWrap()
            minimumHeight = dp(64f)
            setPaddingRelative(dp(12f), dp(10f), dp(8f), dp(10f))
            background = pressable(c.item, 16f)
            setOnClickListener { onClick() }
        }

        // Icon in a tonal circle
        val iconWrap = FrameLayout(this).apply {
            background = roundRect(c.tonal, 20f)
            layoutParams = LinearLayout.LayoutParams(dp(40f), dp(40f)).apply { marginEnd = dp(16f) }
        }
        iconWrap.addView(icon(iconRes, c.onTonal, 20f).apply {
            layoutParams = FrameLayout.LayoutParams(dp(20f), dp(20f), Gravity.CENTER)
        })
        row.addView(iconWrap)

        // Label + description
        val textCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f)
        }
        textCol.addView(TextView(this).apply {
            text = label
            setTextColor(c.onSurface)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(16f))
            textAlignment = View.TEXT_ALIGNMENT_VIEW_START
        })
        textCol.addView(TextView(this).apply {
            text = desc
            setTextColor(c.onSurfaceVariant)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(14f))
            textAlignment = View.TEXT_ALIGNMENT_VIEW_START
        })
        row.addView(textCol)

        // Chevron (mirrors itself in RTL)
        row.addView(icon(R.drawable.ic_popup_chevron, c.onSurfaceVariant, 24f).apply {
            (layoutParams as LinearLayout.LayoutParams).marginStart = dp(8f)
        })

        return row
    }

    /** "Share to" label plus a row of app tiles and a final "More…" tile. */
    private fun buildAppRow(
        apps: List<ShareTargets.Installed>,
        content: String,
        imageUri: String,
        dropsText: Set<String>
    ): LinearLayout {
        val wrap = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            layoutParams = matchWrap().apply { topMargin = dp(16f) }
        }
        wrap.addView(TextView(this).apply {
            text = str("shareTo", "Share to")
            setTextColor(c.onSurfaceVariant)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(14f))
            typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
            textAlignment = View.TEXT_ALIGNMENT_VIEW_START
            setPaddingRelative(dp(4f), 0, dp(4f), dp(8f))
        })
        val row = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            layoutParams = matchWrap()
        }
        apps.forEach { app ->
            row.addView(buildAppSquare(app.label, app.icon) {
                shareToApp(app, content, imageUri, app.packageName in dropsText)
            })
        }
        row.addView(buildAppSquare(str("more", "More…"), null) {
            shareSnippet(content, imageUri); finish()
        })
        wrap.addView(row)
        return wrap
    }

    private fun buildAppSquare(
        label: String,
        appIcon: android.graphics.drawable.Drawable?,
        onClick: () -> Unit
    ): LinearLayout {
        val cell = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            background = pressable(c.item, 16f)
            setPadding(dp(4f), dp(12f), dp(4f), dp(10f))
            layoutParams = LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f).apply {
                marginStart = dp(4f); marginEnd = dp(4f)
            }
            contentDescription = label
            setOnClickListener { onClick() }
        }
        if (appIcon != null) {
            cell.addView(ImageView(this).apply {
                setImageDrawable(appIcon)
                layoutParams = LinearLayout.LayoutParams(dp(40f), dp(40f))
            })
        } else {
            val circle = FrameLayout(this).apply {
                background = roundRect(c.tonal, 20f)
                layoutParams = LinearLayout.LayoutParams(dp(40f), dp(40f))
            }
            circle.addView(icon(R.drawable.ic_popup_more, c.onTonal, 20f).apply {
                layoutParams = FrameLayout.LayoutParams(dp(20f), dp(20f), Gravity.CENTER)
            })
            cell.addView(circle)
        }
        cell.addView(TextView(this).apply {
            text = label
            setTextColor(c.onSurface)
            setTextSize(TypedValue.COMPLEX_UNIT_PX, sp(12f))
            gravity = Gravity.CENTER
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
            layoutParams = matchWrap().apply { topMargin = dp(6f) }
        })
        return cell
    }

    // ── Actions ─────────────────────────────────────────────────────────────

    private fun copyText(text: String) {
        if (text.isBlank()) return
        SecureWindow.copy(this, ClipData.newPlainText("snippet", text))
    }

    private fun copyImage(rawUri: String) {
        if (rawUri.isBlank()) { toast(str("noImage", "No image")); return }
        try {
            val file = File(rawUri.removePrefix("file://"))
            if (!file.exists()) { toast(str("imageNotFound", "Image not found")); return }
            val uri: Uri = FileProvider.getUriForFile(this, "$packageName.fileprovider", file)
            SecureWindow.copy(this, ClipData.newUri(contentResolver, "snippet_image", uri))
            toast(str("imageCopied", "Image copied!"))
        } catch (_: Exception) {
            toast(str("imageCopyFailed", "Could not copy image"))
        }
    }

    /** Sends the snippet straight to one app (standard ACTION_SEND, limited to that package). */
    private fun shareToApp(app: ShareTargets.Installed, content: String, imageUri: String, appDropsText: Boolean) {
        try {
            val intent = buildShareIntent(content, imageUri).setPackage(app.packageName)
            if (intent.resolveActivity(packageManager) != null) {
                if (appDropsText && content.isNotBlank()) {
                    // This app ignores shared text, so put it on the clipboard for pasting.
                    copyText(content)
                    toast(str("captionCopied", "Text copied, paste it as your caption"))
                }
                startActivity(intent)
            } else {
                // The app can't take this kind of share (e.g. plain text to an
                // image-only app): copy the text and just open the app.
                if (content.isNotBlank()) {
                    copyText(content)
                    toast(str("pasteInApp", "Text copied, paste it in {app}").replace("{app}", app.label))
                }
                val launch = packageManager.getLaunchIntentForPackage(app.packageName)
                if (launch != null) startActivity(launch) else toast(str("shareFailed", "Could not open share sheet"))
            }
        } catch (_: Exception) {
            toast(str("shareFailed", "Could not open share sheet"))
        }
        finish()
    }

    private fun buildShareIntent(content: String, rawUri: String): Intent =
        Intent(Intent.ACTION_SEND).apply {
            if (rawUri.isNotBlank()) {
                type = "image/*"
                val file = File(rawUri.removePrefix("file://"))
                val uri = FileProvider.getUriForFile(this@CopyChoiceActivity, "$packageName.fileprovider", file)
                putExtra(Intent.EXTRA_STREAM, uri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            } else {
                type = "text/plain"
            }
            if (content.isNotBlank()) putExtra(Intent.EXTRA_TEXT, content)
        }

    private fun shareSnippet(content: String, rawUri: String) {
        try {
            val intent = buildShareIntent(content, rawUri)
            startActivity(Intent.createChooser(intent, str("shareVia", "Share via")))
        } catch (_: Exception) {
            toast(str("shareFailed", "Could not open share sheet"))
        }
    }

    private fun toast(msg: String) = Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()
}
