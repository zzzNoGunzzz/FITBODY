package com.fitbody.app;

import android.app.Activity;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.text.Editable;
import android.text.InputType;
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
        getWindow().setStatusBarColor(palette.background);
        getWindow().setNavigationBarColor(palette.surface);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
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
        header.setPadding(dp(18), dp(14), dp(18), dp(12));
        root.addView(header);
        TextView back = text("←  Quay lại", 14, palette.text, true);
        back.setMinHeight(dp(48));
        back.setGravity(android.view.Gravity.CENTER_VERTICAL);
        back.setOnClickListener(view -> finish());
        header.addView(back);
        LinearLayout titleCard = new LinearLayout(this);
        titleCard.setOrientation(LinearLayout.VERTICAL);
        titleCard.setPadding(dp(18), dp(17), dp(18), dp(17));
        GradientDrawable hero = new GradientDrawable(GradientDrawable.Orientation.TL_BR,
            new int[] { palette.primary, palette.secondary });
        hero.setCornerRadius(dp(22));
        titleCard.setBackground(hero);
        TextView kicker = text("FITBODY · TẬP LUYỆN", 10, Color.WHITE, true);
        kicker.setLetterSpacing(.08f);
        titleCard.addView(kicker);
        TextView title = text("Thư viện bài tập", 25, Color.WHITE, true);
        LinearLayout.LayoutParams titleParams = new LinearLayout.LayoutParams(-1, -2);
        titleParams.topMargin = dp(5);
        titleCard.addView(title, titleParams);
        TextView count = text(exercises.length() + " bài tập · Chọn bài phù hợp với bạn", 13,
            Color.argb(235, 255, 255, 255), false);
        LinearLayout.LayoutParams countParams = new LinearLayout.LayoutParams(-1, -2);
        countParams.topMargin = dp(4);
        titleCard.addView(count, countParams);
        LinearLayout.LayoutParams titleCardParams = new LinearLayout.LayoutParams(-1, -2);
        titleCardParams.topMargin = dp(6);
        header.addView(titleCard, titleCardParams);
        EditText search = new EditText(this);
        search.setSingleLine(true);
        search.setHint("Tìm bài tập hoặc nhóm cơ");
        search.setTextSize(16);
        search.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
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
        list.setPadding(dp(18), dp(4), dp(18), dp(22));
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
            card.setOrientation(LinearLayout.HORIZONTAL);
            card.setGravity(android.view.Gravity.CENTER_VERTICAL);
            card.setPadding(dp(14), dp(13), dp(14), dp(13));
            GradientDrawable cardShape = rounded(palette.surface, 17);
            cardShape.setStroke(dp(1), palette.border);
            card.setBackground(cardShape);
            card.setMinimumHeight(dp(76));
            TextView number = text(String.format(Locale.ROOT, "%02d", visible), 11, palette.primary, true);
            number.setGravity(android.view.Gravity.CENTER);
            number.setBackground(rounded(Color.argb(25, Color.red(palette.primary), Color.green(palette.primary), Color.blue(palette.primary)), 11));
            card.addView(number, new LinearLayout.LayoutParams(dp(36), dp(36)));
            LinearLayout copy = new LinearLayout(this);
            copy.setOrientation(LinearLayout.VERTICAL);
            copy.setPadding(dp(11), 0, 0, 0);
            copy.addView(text(name, 16, palette.text, true));
            TextView details = text(group + " · " + item.optString("level"), 12, palette.muted, false);
            LinearLayout.LayoutParams detailsParams = new LinearLayout.LayoutParams(-1, -2);
            detailsParams.topMargin = dp(4);
            copy.addView(details, detailsParams);
            card.addView(copy, new LinearLayout.LayoutParams(0, -2, 1));
            card.setOnClickListener(view -> {
                setResult(Activity.RESULT_OK, new Intent().putExtra("exerciseName", name));
                finish();
            });
            LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, -2);
            params.bottomMargin = dp(9);
            list.addView(card, params);
        }
        if (visible == 0) {
            TextView empty = text("Không tìm thấy bài tập phù hợp.\nThử từ khóa khác nhé.", 15, palette.muted, false);
            empty.setGravity(android.view.Gravity.CENTER);
            empty.setPadding(dp(16), dp(30), dp(16), dp(30));
            empty.setBackground(rounded(palette.surface, 18));
            list.addView(empty);
        }
    }
}
