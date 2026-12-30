package com.fitbody.app;

import android.content.Intent;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "FitBodyMobileUI")
public class FitBodyMobileUIPlugin extends Plugin {
    @PluginMethod
    public void openMembership(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            Intent intent = new Intent(getActivity(), MembershipActivity.class);
            String tier = call.getString("displayTier");
            if (tier != null) intent.putExtra("displayTier", tier);
            getActivity().startActivity(intent);
            call.resolve();
        });
    }
}
