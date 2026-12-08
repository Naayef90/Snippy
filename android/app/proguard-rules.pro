# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# react-native-reanimated
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# Snippy's own native code (React modules, widgets, billing bridge, activities).
# Small, and reached from JS and the manifest, so keep it unrenamed.
-keep class com.clipboardsnippetboard.app.** { *; }

# react-native-android-widget builds RemoteViews from JS and ships no consumer rules.
-keep class com.reactnativeandroidwidget.** { *; }

# Google Play Billing (used by PlayBillingModule)
-keep class com.android.billingclient.** { *; }

# MMKV (JSI storage)
-keep class com.tencent.mmkv.** { *; }
-keep class com.mrousavy.mmkv.** { *; }

# Keep line numbers so crash reports in Play Console stay readable.
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# Add any project specific keep options here:
