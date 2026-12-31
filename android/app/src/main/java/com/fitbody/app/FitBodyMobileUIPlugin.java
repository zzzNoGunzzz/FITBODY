package com.fitbody.app;

import android.app.Activity;
import android.content.Intent;
import android.os.Build;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import org.json.JSONArray;

@CapacitorPlugin(
    name = "FitBodyMobileUI",
    permissions = {
        @Permission(alias = "localNetwork", strings = { "android.permission.ACCESS_LOCAL_NETWORK" })
    }
)
public class FitBodyMobileUIPlugin extends Plugin {
    @PluginMethod
    public void requestLocalNetworkPermission(PluginCall call) {
        if (Build.VERSION.SDK_INT < 37 || getPermissionState("localNetwork") == PermissionState.GRANTED) {
            resolveLocalNetworkPermission(call, true);
            return;
        }
        requestPermissionForAlias("localNetwork", call, "localNetworkPermissionCallback");
    }

    @PermissionCallback
    private void localNetworkPermissionCallback(PluginCall call) {
        resolveLocalNetworkPermission(call, getPermissionState("localNetwork") == PermissionState.GRANTED);
    }

    private void resolveLocalNetworkPermission(PluginCall call, boolean granted) {
        JSObject response = new JSObject();
        response.put("granted", granted);
        call.resolve(response);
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
