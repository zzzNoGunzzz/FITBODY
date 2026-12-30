package com.fitbody.app;

import android.app.Activity;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import java.text.Normalizer;
import java.util.Locale;

public class ExerciseCatalogActivity extends AppCompatActivity {
    private LinearLayout list;
    private JSONArray exercises = new JSONArray();
    private MembershipPalette palette;

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private GradientDrawable rounded(int color, int radius) {
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(color);
        shape.setCornerRadius(dp(radius));
        return shape;
    }

    private TextView text(String value, int size, int color, boolean bold) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(color);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return view;
    }

    private String searchable(String value) {
        return Normalizer.normalize(value, Normalizer.Form.NFD)
            .replaceAll("\\p{M}+", "").replace('đ', 'd').replace('Đ', 'D')
            .toLowerCase(Locale.ROOT);
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        palette = MembershipPalette.forDisplay(getIntent().getStringExtra("displayTier"));
        try {
            exercises = new JSONArray(getIntent().getStringExtra("exercises"));
        } catch (JSONException | NullPointerException ignored) {
            exercises = new JSONArray();
        }
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(palette.background);
        root.setOnApplyWindowInsetsListener((view, insets) -> {
            view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            return insets;
        });
        LinearLayout header = new LinearLayout(this);
        header.setOrientation(LinearLayout.VERTICAL);
        header.setPadding(dp(20), dp(16), dp(20), dp(12));
        root.addView(header);
        TextView back = text("‹  Quay lại", 16, palette.text, true);
        back.setMinHeight(dp(48));
        back.setGravity(android.view.Gravity.CENTER_VERTICAL);
        back.setOnClickListener(view -> finish());
        header.addView(back);
        header.addView(text("Thư viện bài tập", 28, palette.text, true));
        TextView count = text(exercises.length() + " bài tập", 14, palette.muted, false);
        header.addView(count);
        EditText search = new EditText(this);
        search.setSingleLine(true);
        search.setHint("Tìm bài tập hoặc nhóm cơ");
        search.setTextSize(16);
        search.setTextColor(palette.text);
        search.setHintTextColor(palette.muted);
        search.setBackground(rounded(palette.surface, 12));
        search.setPadding(dp(14), 0, dp(14), 0);
        search.setMinHeight(dp(48));
        LinearLayout.LayoutParams searchParams = new LinearLayout.LayoutParams(-1, -2);
        searchParams.topMargin = dp(12);
        header.addView(search, searchParams);
        root.setFocusableInTouchMode(true);
        ScrollView scroll = new ScrollView(this);
        list = new LinearLayout(this);
        list.setOrientation(LinearLayout.VERTICAL);
        list.setPadding(dp(20), dp(4), dp(20), dp(20));
        scroll.addView(list);
        root.addView(scroll, new LinearLayout.LayoutParams(-1, 0, 1));
        search.addTextChangedListener(new TextWatcher() {
            public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            public void onTextChanged(CharSequence s, int start, int before, int count) { render(s.toString()); }
            public void afterTextChanged(Editable value) {}
        });
        render("");
        setContentView(root);
    }

    private void render(String query) {
        list.removeAllViews();
        String needle = searchable(query.trim());
        int visible = 0;
        for (int index = 0; index < exercises.length(); index++) {
            JSONObject item = exercises.optJSONObject(index);
            if (item == null) continue;
            String name = item.optString("name");
            String group = item.optString("group");
            if (!searchable(name + " " + group).contains(needle)) continue;
            visible++;
            LinearLayout card = new LinearLayout(this);
            card.setOrientation(LinearLayout.VERTICAL);
            card.setPadding(dp(16), dp(14), dp(16), dp(14));
            card.setBackground(rounded(palette.surface, 16));
            card.setMinimumHeight(dp(70));
            card.addView(text(name, 18, palette.text, true));
            card.addView(text(group + " · " + item.optString("level"), 14, palette.muted, false));
            card.setOnClickListener(view -> {
                setResult(Activity.RESULT_OK, new Intent().putExtra("exerciseName", name));
                finish();
            });
            LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, -2);
            params.bottomMargin = dp(10);
            list.addView(card, params);
        }
        if (visible == 0) list.addView(text("Không tìm thấy bài tập phù hợp.", 16, palette.muted, false));
    }
}
