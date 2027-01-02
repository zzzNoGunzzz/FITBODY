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
            return new MembershipPalette("#7657E8", "#A58BFF", "#7657E8", "#F3F0FF",
                "#FFFFFF", "#302D45", "#E5DFFC", "#77758B");
        }
        if ("ULTRA".equals(id)) {
            return new MembershipPalette("#D59A2B", "#FFD574", "#B87919", "#FFF8E9",
                "#FFFFFF", "#302D45", "#F1E2C0", "#77758B");
        }
        return new MembershipPalette("#F28A1D", "#FFC044", "#D76E12", "#EFF7FF",
            "#FFFFFF", "#302D45", "#DCE9F6", "#77758B");
    }
}
