package app.wonders.cabinet;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.Locale;

public class MainActivity extends Activity {
  private WebView web;
  private TextToSpeech tts;
  private boolean ttsReady = false;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().setStatusBarColor(Color.parseColor("#120f17"));
    web = new WebView(this);
    web.setBackgroundColor(Color.parseColor("#120f17"));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setAllowFileAccess(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if ("file".equals(u.getScheme())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) {}
        return true;
      }
    });
    tts = new TextToSpeech(this, st -> {
      if (st == TextToSpeech.SUCCESS) {
        tts.setLanguage(Locale.UK);
        ttsReady = true;
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
          @Override public void onStart(String id) {}
          @Override public void onDone(String id) { done(id); }
          @Override public void onError(String id) { done(id); }
          @Override public void onStop(String id, boolean interrupted) { done(id); }
        });
      }
    });
    web.addJavascriptInterface(new Bridge(), "AndroidTTS");
    setContentView(web);
    if (b != null) web.restoreState(b); else web.loadUrl("file:///android_asset/index.html");
  }

  private void done(String id) {
    final String safe = id.replaceAll("[^A-Za-z0-9]", "");
    runOnUiThread(() -> web.evaluateJavascript("window.__ttsDone&&window.__ttsDone('" + safe + "')", null));
  }

  class Bridge {
    @JavascriptInterface public void speak(String text, String id) {
      if (!ttsReady) { done(id); return; }
      tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id);
    }
    @JavascriptInterface public void stop() { if (ttsReady) tts.stop(); }
  }

  @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

  @Override public void onBackPressed() {
    web.evaluateJavascript("window.__back?window.__back():false", r -> { if (!"true".equals(r)) finish(); });
  }

  @Override protected void onDestroy() { if (tts != null) tts.shutdown(); super.onDestroy(); }
}
