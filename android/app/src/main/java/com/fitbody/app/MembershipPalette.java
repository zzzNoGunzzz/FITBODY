package com.fitbody.app;

import android.graphics.Color;
import java.util.Locale;

/** Visual colors for the native membership screen. */
public final class MembershipPalette {
    public final int primary;
    public final int secondary;
    public final int accent;
    public final int background;
    public final int surface;
    public final int text;
    public final int border;
    public final int muted;

    private MembershipPalette(String primary, String secondary, String accent, String background,
                              String surface, String text, String border, String muted) {
        this.primary = Color.parseColor(primary);
        this.secondary = Color.parseColor(secondary);
        this.accent = Color.parseColor(accent);
        this.background = Color.parseColor(background);
        this.surface = Color.parseColor(surface);
        this.text = Color.parseColor(text);
        this.border = Color.parseColor(border);
        this.muted = Color.parseColor(muted);
    }

    public static MembershipPalette forDisplay(String tier) {
        String id = tier == null ? "" : tier.toUpperCase(Locale.ROOT);
        if ("PRO".equals(id)) {
            return new MembershipPalette("#7545D8", "#B15DFF", "#D5A6FF", "#171329",
                "#221C38", "#F7F2FF", "#403451", "#C9BCD9");
        }
        if ("ULTRA".equals(id)) {
            return new MembershipPalette("#D6AD58", "#F2E5C3", "#A77B32", "#121212",
                "#1C1C1C", "#F7F1E5", "#40382B", "#C9BEA8");
        }
        return new MembershipPalette("#1677E8", "#20C6D7", "#64D6C5", "#F3F7FC",
            "#FFFFFF", "#172B45", "#D8E3EF", "#52657B");
    }
}
