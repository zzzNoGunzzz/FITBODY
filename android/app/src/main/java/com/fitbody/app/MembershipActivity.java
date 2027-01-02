package com.fitbody.app;

import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;
import java.util.Locale;

public class MembershipActivity extends AppCompatActivity {
    private MembershipPalette palette;

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private GradientDrawable rounded(int color, int radius, int border) {
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(color);
        shape.setCornerRadius(dp(radius));
        if (border != 0) shape.setStroke(dp(1), border);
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

    private void addGap(LinearLayout parent, int height) {
        View gap = new View(this);
        parent.addView(gap, new LinearLayout.LayoutParams(-1, dp(height)));
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        palette = MembershipPalette.forDisplay(getIntent().getStringExtra("displayTier"));
        getWindow().setStatusBarColor(palette.background);
        getWindow().setNavigationBarColor(palette.surface);
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        int ink = palette.text;
        int muted = palette.muted;
        ScrollView scroll = new ScrollView(this);
        scroll.setBackgroundColor(palette.background);
        scroll.setFillViewport(true);
        scroll.setOnApplyWindowInsetsListener((view, insets) -> {
            view.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
            return insets;
        });
        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        content.setPadding(dp(20), dp(16), dp(20), dp(24));
        scroll.addView(content);
        Button back = new Button(this);
        back.setText("←  Quay lại");
        back.setAllCaps(false);
        back.setTextColor(ink);
        back.setBackgroundTintList(ColorStateList.valueOf(palette.surface));
        back.setOnClickListener(view -> finish());
        content.addView(back, new LinearLayout.LayoutParams(-2, dp(48)));
        addGap(content, 14);
        LinearLayout hero = new LinearLayout(this);
        hero.setOrientation(LinearLayout.VERTICAL);
        hero.setPadding(dp(20), dp(20), dp(20), dp(20));
        GradientDrawable heroShape = new GradientDrawable(GradientDrawable.Orientation.TL_BR,
            new int[] { palette.primary, palette.secondary });
        heroShape.setCornerRadius(dp(24));
        hero.setBackground(heroShape);
        hero.addView(text("FITBODY · MEMBERSHIP", 10, Color.WHITE, true));
        TextView heroTitle = text("Gói thành viên", 26, Color.WHITE, true);
        LinearLayout.LayoutParams heroTitleParams = new LinearLayout.LayoutParams(-1, -2);
        heroTitleParams.topMargin = dp(7);
        hero.addView(heroTitle, heroTitleParams);
        String tier = getIntent().getStringExtra("displayTier");
        if (tier != null) tier = tier.toUpperCase(Locale.ROOT);
        boolean known = "REGULAR".equals(tier) || "PRO".equals(tier) || "ULTRA".equals(tier);
        TextView status = text(known ? "Gói hiện tại · " + tier : "Chưa có thông tin gói được đồng bộ.", 13,
            Color.argb(235, 255, 255, 255), false);
        LinearLayout.LayoutParams statusParams = new LinearLayout.LayoutParams(-1, -2);
        statusParams.topMargin = dp(5);
        hero.addView(status, statusParams);
        content.addView(hero);
        addGap(content, 20);
        addPlan(content, "Regular", "Gói miễn phí với giao diện xanh sáng.", "●", "#1677E8", known && "REGULAR".equals(tier));
        addPlan(content, "Pro", "Gói cao cấp với bảng màu tím.", "◆", "#7545D8", known && "PRO".equals(tier));
        addPlan(content, "Ultra", "Gói cao cấp nhất với bảng màu champagne.", "✦", "#A77B32", known && "ULTRA".equals(tier));
        content.addView(text("Nâng cấp trong ứng dụng · Sắp ra mắt", 14, muted, false));
        setContentView(scroll);
    }

    private void addPlan(LinearLayout parent, String name, String description, String symbol, String hex, boolean current) {
        int accent = Color.parseColor(hex);
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(18), dp(16), dp(18), dp(16));
        card.setBackground(rounded(palette.surface, 18, palette.border));
        TextView icon = text(symbol, 22, accent, true);
        icon.setGravity(Gravity.CENTER);
        icon.setBackground(rounded(Color.argb(22, Color.red(accent), Color.green(accent), Color.blue(accent)), 12, 0));
        card.addView(icon, new LinearLayout.LayoutParams(dp(44), dp(44)));
        addGap(card, 10);
        card.addView(text(name, 21, palette.text, true));
        addGap(card, 4);
        card.addView(text(description, 15, palette.muted, false));
        if (current) {
            addGap(card, 8);
            card.addView(text("Gói hiện tại", 13, palette.text, true));
        }
        parent.addView(card, new LinearLayout.LayoutParams(-1, -2));
        addGap(parent, 12);
    }
}
