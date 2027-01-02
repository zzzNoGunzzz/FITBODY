using System.IO;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;

public static class FitBodyWebBuild
{
    public static void BuildWebGL()
    {
        const string scenePath = "Assets/Scenes/FITBODYAvatar.unity";
        var scenesDirectory = Path.GetDirectoryName(scenePath);
        if (!Directory.Exists(scenesDirectory)) Directory.CreateDirectory(scenesDirectory);

        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
        var root = new GameObject("FITBODY Avatar Studio");
        var avatar = root.AddComponent<FitBodyAvatar>();
        avatar.surfaceShader = Shader.Find("Standard");
        if (avatar.surfaceShader == null) throw new System.Exception("Unity's Standard shader could not be found.");
        EditorSceneManager.SaveScene(scene, scenePath);
        EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene(scenePath, true) };

        PlayerSettings.companyName = "FITBODY";
        PlayerSettings.productName = "FITBODYFitWorld";
        PlayerSettings.bundleVersion = "1.0.5";
        PlayerSettings.defaultScreenWidth = 960;
        PlayerSettings.defaultScreenHeight = 600;
        PlayerSettings.WebGL.compressionFormat = WebGLCompressionFormat.Disabled;
        PlayerSettings.WebGL.decompressionFallback = false;
        PlayerSettings.WebGL.threadsSupport = false;
        PlayerSettings.WebGL.template = "PROJECT:FitBodyAvatar";

        var outputDirectory = Path.GetFullPath(Path.Combine(Application.dataPath, "../WebGLBuild"));
        var options = new BuildPlayerOptions
        {
            scenes = new[] { scenePath },
            locationPathName = outputDirectory,
            target = BuildTarget.WebGL,
            options = BuildOptions.None,
        };
        var report = BuildPipeline.BuildPlayer(options);
        if (report.summary.result != BuildResult.Succeeded)
        {
            throw new System.Exception("Unity WebGL build failed: " + report.summary.result);
        }
        Debug.Log("FITBODY Unity WebGL build created at " + outputDirectory);
    }
}
