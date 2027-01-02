package com.fitbody.app;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;

@CapacitorPlugin(name = "FitBodyMobileUI")
public class FitBodyMobileUIPlugin extends Plugin {
    @PluginMethod
    public void setOrientation(PluginCall call) {
        String orientation = call.getString("orientation", "portrait");
        int requested;
        if ("landscape".equalsIgnoreCase(orientation)) requested = ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE;
        else if ("portrait".equalsIgnoreCase(orientation)) requested = ActivityInfo.SCREEN_ORIENTATION_PORTRAIT;
        else { call.reject("Orientation must be portrait or landscape"); return; }
        getActivity().runOnUiThread(() -> {
            getActivity().setRequestedOrientation(requested);
            call.resolve();
        });
    }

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

    @PluginMethod
    public void openExerciseCatalog(PluginCall call) {
        JSONArray exercises = call.getArray("exercises");
        if (exercises == null) {
            call.reject("Missing exercise catalog");
            return;
        }
        Intent intent = new Intent(getActivity(), ExerciseCatalogActivity.class);
        intent.putExtra("exercises", exercises.toString());
        intent.putExtra("displayTier", call.getString("displayTier"));
        startActivityForResult(call, intent, "onExerciseCatalogResult");
    }

    @ActivityCallback
    private void onExerciseCatalogResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        JSObject response = new JSObject();
        if (result.getResultCode() == Activity.RESULT_OK && result.getData() != null) {
            response.put("exerciseName", result.getData().getStringExtra("exerciseName"));
        }
        call.resolve(response);
    }
}
