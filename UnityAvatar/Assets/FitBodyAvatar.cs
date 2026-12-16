using System;
using UnityEngine;

public sealed class FitBodyAvatar : MonoBehaviour
{
    private const int MeshSides = 32;
    private Transform avatar;
    private float dragX;
    private bool dragging;

    public Shader surfaceShader;

    private struct Profile
    {
        public readonly float y;
        public readonly float x;
        public readonly float z;

        public Profile(float y, float x, float z)
        {
            this.y = y;
            this.x = x;
            this.z = z;
        }
    }

    private void Start()
    {
        QualitySettings.antiAliasing = 2;
        Application.targetFrameRate = 60;
        RenderSettings.ambientLight = new Color(0.42f, 0.4f, 0.4f);
        RenderSettings.fog = true;
        RenderSettings.fogColor = new Color(0.075f, 0.083f, 0.105f);
        RenderSettings.fogDensity = 0.018f;

        var isFemale = string.Equals(ReadQueryValue("gender"), "female", StringComparison.OrdinalIgnoreCase);
        CreateStage();
        CreateLighting();
        CreateCamera();
        CreateAvatar(isFemale, ReadQueryValue("outfit"));
    }

    private void Update()
    {
        if (Input.touchCount > 0)
        {
            var touch = Input.GetTouch(0);
            if (touch.phase == TouchPhase.Began)
            {
                dragX = touch.position.x;
                dragging = true;
            }
            else if (dragging && touch.phase == TouchPhase.Moved)
            {
                RotateFromDelta(touch.position.x - dragX);
                dragX = touch.position.x;
            }
            else if (touch.phase == TouchPhase.Ended || touch.phase == TouchPhase.Canceled)
            {
                dragging = false;
            }
            return;
        }

        if (Input.GetMouseButtonDown(0))
        {
            dragX = Input.mousePosition.x;
            dragging = true;
        }
        else if (dragging && Input.GetMouseButton(0))
        {
            var pointerX = Input.mousePosition.x;
            RotateFromDelta(pointerX - dragX);
            dragX = pointerX;
        }
        else if (Input.GetMouseButtonUp(0))
        {
            dragging = false;
        }
    }

    private void RotateFromDelta(float delta)
    {
        if (avatar != null) avatar.Rotate(Vector3.up, -delta * 0.32f, Space.World);
    }

    private static string ReadQueryValue(string key)
    {
        var queryStart = Application.absoluteURL.IndexOf('?');
        if (queryStart < 0) return string.Empty;

        foreach (var part in Application.absoluteURL.Substring(queryStart + 1).Split('&'))
        {
            var pair = part.Split(new[] { '=' }, 2);
            if (pair.Length == 2 && string.Equals(Uri.UnescapeDataString(pair[0]), key, StringComparison.OrdinalIgnoreCase))
            {
                return Uri.UnescapeDataString(pair[1]);
            }
        }
        return string.Empty;
    }

    private void CreateStage()
    {
        var floor = new GameObject("Studio floor");
        var floorFilter = floor.AddComponent<MeshFilter>();
        floorFilter.sharedMesh = BuildFloor();
        floor.AddComponent<MeshRenderer>();
        floor.name = "Studio floor";
        floor.transform.position = new Vector3(0f, -0.035f, 0f);
        SetMaterial(floor, CreateMaterial(new Color(0.09f, 0.105f, 0.13f), 0.72f));

        var plinth = AddEllipsoid("Avatar plinth", transform, new Vector3(0f, 0.025f, 0f), new Vector3(0.79f, 0.045f, 0.79f), CreateMaterial(new Color(0.13f, 0.15f, 0.18f), 0.36f));
        plinth.name = "Avatar plinth";
        var trim = new GameObject("Plinth accent");
        var trimFilter = trim.AddComponent<MeshFilter>();
        trimFilter.sharedMesh = BuildTorus(0.77f, 0.012f, 64, 8);
        trim.AddComponent<MeshRenderer>();
        trim.name = "Plinth accent";
        trim.transform.position = new Vector3(0f, 0.075f, 0f);
        var trimMaterial = CreateMaterial(new Color(0.36f, 0.83f, 0.78f), 0.28f);
        trimMaterial.EnableKeyword("_EMISSION");
        trimMaterial.SetColor("_EmissionColor", new Color(0.08f, 0.35f, 0.28f));
        SetMaterial(trim, trimMaterial);
    }

    private static Mesh BuildFloor()
    {
        var mesh = new Mesh();
        mesh.vertices = new[]
        {
            new Vector3(-12f, 0f, -12f),
            new Vector3(12f, 0f, -12f),
            new Vector3(12f, 0f, 12f),
            new Vector3(-12f, 0f, 12f),
        };
        mesh.uv = new[] { Vector2.zero, Vector2.right, Vector2.one, Vector2.up };
        mesh.triangles = new[] { 0, 2, 1, 0, 3, 2 };
        mesh.RecalculateNormals();
        return mesh;
    }

    private static Mesh BuildTorus(float radius, float tubeRadius, int ringSegments, int tubeSegments)
    {
        var vertices = new Vector3[ringSegments * tubeSegments];
        var triangles = new int[ringSegments * tubeSegments * 6];
        for (var ring = 0; ring < ringSegments; ring++)
        {
            var angle = ring * Mathf.PI * 2f / ringSegments;
            for (var tube = 0; tube < tubeSegments; tube++)
            {
                var tubeAngle = tube * Mathf.PI * 2f / tubeSegments;
                var sectionRadius = radius + tubeRadius * Mathf.Cos(tubeAngle);
                vertices[ring * tubeSegments + tube] = new Vector3(
                    sectionRadius * Mathf.Cos(angle),
                    tubeRadius * Mathf.Sin(tubeAngle),
                    sectionRadius * Mathf.Sin(angle));
            }
        }

        var index = 0;
        for (var ring = 0; ring < ringSegments; ring++)
        {
            for (var tube = 0; tube < tubeSegments; tube++)
            {
                var current = ring * tubeSegments + tube;
                var nextRing = ((ring + 1) % ringSegments) * tubeSegments + tube;
                var nextTube = ring * tubeSegments + (tube + 1) % tubeSegments;
                var nextBoth = ((ring + 1) % ringSegments) * tubeSegments + (tube + 1) % tubeSegments;
                triangles[index++] = current;
                triangles[index++] = nextRing;
                triangles[index++] = nextTube;
                triangles[index++] = nextTube;
                triangles[index++] = nextRing;
                triangles[index++] = nextBoth;
            }
        }

        var mesh = new Mesh();
        mesh.vertices = vertices;
        mesh.triangles = triangles;
        mesh.RecalculateNormals();
        mesh.RecalculateBounds();
        return mesh;
    }

    private static void CreateLighting()
    {
        AddDirectionalLight("Key light", new Color(1f, 0.82f, 0.68f), 0.95f, new Vector3(-3f, 5f, 4f));
        AddDirectionalLight("Fill light", new Color(0.62f, 0.78f, 1f), 0.42f, new Vector3(3f, 2f, 2f));
        AddDirectionalLight("Rim light", new Color(1f, 0.45f, 0.28f), 0.78f, new Vector3(1f, 3f, -4f));
    }

    private static void AddDirectionalLight(string name, Color color, float intensity, Vector3 position)
    {
        var lightObject = new GameObject(name);
        var light = lightObject.AddComponent<Light>();
        light.type = LightType.Directional;
        light.color = color;
        light.intensity = intensity;
        light.shadows = LightShadows.None;
        lightObject.transform.position = position;
        lightObject.transform.rotation = Quaternion.LookRotation(-position.normalized);
    }

    private static void CreateCamera()
    {
        var cameraObject = new GameObject("Avatar camera");
        var camera = cameraObject.AddComponent<Camera>();
        camera.clearFlags = CameraClearFlags.SolidColor;
        camera.backgroundColor = new Color(0.075f, 0.083f, 0.105f, 1f);
        camera.fieldOfView = 31f;
        camera.nearClipPlane = 0.05f;
        camera.farClipPlane = 40f;
        cameraObject.transform.position = new Vector3(0f, 1.02f, 4.15f);
        cameraObject.transform.LookAt(new Vector3(0f, 0.98f, 0f));
        cameraObject.AddComponent<AudioListener>();
    }

    private void CreateAvatar(bool isFemale, string outfit)
    {
        avatar = new GameObject(isFemale ? "FITBODY Athlete Female" : "FITBODY Athlete Male").transform;
        var skin = CreateMaterial(new Color(0.68f, 0.43f, 0.32f), 0.3f);
        var skinLight = CreateMaterial(new Color(0.77f, 0.53f, 0.4f), 0.28f);
        var hair = CreateMaterial(new Color(0.09f, 0.065f, 0.055f), 0.42f);
        var eyeWhite = CreateMaterial(new Color(0.86f, 0.82f, 0.74f), 0.35f);
        var eyeDark = CreateMaterial(new Color(0.075f, 0.055f, 0.048f), 0.2f);
        var lip = CreateMaterial(isFemale ? new Color(0.37f, 0.17f, 0.17f) : new Color(0.31f, 0.18f, 0.15f), 0.38f);
        var fabric = CreateMaterial(OutfitColor(outfit), 0.3f);
        var darkFabric = CreateMaterial(new Color(0.075f, 0.095f, 0.11f), 0.32f);
        var trim = CreateMaterial(outfit == "sport-joggers" ? new Color(0.8f, 0.61f, 0.32f) : new Color(0.3f, 0.82f, 0.74f), 0.45f);
        var shoe = CreateMaterial(new Color(0.07f, 0.085f, 0.1f), 0.42f);
        var sole = CreateMaterial(new Color(0.76f, 0.76f, 0.71f), 0.22f);

        CreateBody(isFemale, outfit, skin, skinLight, fabric, darkFabric, trim, shoe, sole);
        CreateHead(isFemale, skin, skinLight, hair, eyeWhite, eyeDark, lip, trim);
    }

    private void CreateBody(bool isFemale, string outfit, Material skin, Material skinLight, Material fabric, Material darkFabric, Material trim, Material shoe, Material sole)
    {
        var shoulder = isFemale ? 0.37f : 0.42f;
        var hip = isFemale ? 0.34f : 0.29f;
        var waist = isFemale ? 0.235f : 0.26f;
        var chest = isFemale ? 0.375f : 0.4f;

        AddLoft("Body", avatar, new[]
        {
            new Profile(0.77f, hip, 0.22f),
            new Profile(0.91f, hip * 0.96f, 0.205f),
            new Profile(1.02f, waist, 0.18f),
            new Profile(1.17f, waist * 1.08f, 0.19f),
            new Profile(1.31f, chest * 0.9f, 0.22f),
            new Profile(1.46f, shoulder, 0.205f),
            new Profile(1.53f, shoulder * 0.8f, 0.17f),
        }, skin);

        AddLoft("Training top", avatar, new[]
        {
            new Profile(0.99f, waist * 1.07f, 0.194f),
            new Profile(1.11f, waist * 1.13f, 0.202f),
            new Profile(1.24f, chest * 0.94f, 0.235f),
            new Profile(1.38f, shoulder * 0.98f, 0.235f),
            new Profile(1.49f, shoulder * 0.88f, 0.2f),
            new Profile(1.53f, shoulder * 0.75f, 0.173f),
        }, fabric);

        AddLoft("Waistband", avatar, new[]
        {
            new Profile(0.91f, hip * 1.08f, 0.22f),
            new Profile(0.935f, hip * 1.12f, 0.23f),
            new Profile(0.975f, hip * 1.1f, 0.225f),
            new Profile(1.0f, hip * 1.04f, 0.215f),
        }, darkFabric);

        for (var side = -1; side <= 1; side += 2)
        {
            var x = side * shoulder;
            AddEllipsoid("Shoulder", avatar, new Vector3(x, 1.43f, 0f), new Vector3(0.125f, 0.14f, 0.13f), skinLight);
            if (outfit != "tank-shorts")
            {
                AddLimb("Sleeve", avatar, new Vector3(x, 1.44f, 0f), new Vector3(side * (shoulder + 0.14f), 1.23f, 0f), 0.135f, 0.105f, fabric);
                AddLimb("Sleeve cuff", avatar, new Vector3(side * (shoulder + 0.115f), 1.25f, 0f), new Vector3(side * (shoulder + 0.15f), 1.19f, 0f), 0.11f, 0.105f, trim);
            }

            var elbowX = side * (shoulder + 0.17f);
            var wristX = side * (shoulder + 0.2f);
            AddLimb("Upper arm", avatar, new Vector3(x, 1.42f, 0f), new Vector3(elbowX, 1.06f, 0f), 0.105f, 0.077f, skin);
            AddEllipsoid("Elbow", avatar, new Vector3(elbowX, 1.045f, 0f), new Vector3(0.078f, 0.078f, 0.08f), skin);
            AddLimb("Forearm", avatar, new Vector3(elbowX, 1.04f, 0f), new Vector3(wristX, 0.69f, 0.025f), 0.076f, 0.052f, skinLight);
            AddEllipsoid("Palm", avatar, new Vector3(wristX, 0.625f, 0.045f), new Vector3(0.075f, 0.105f, 0.047f), skin);
            for (var finger = 0; finger < 4; finger++)
            {
                var fingerX = wristX + side * ((finger - 1.5f) * 0.031f);
                var fingerLength = 0.115f - Mathf.Abs(finger - 1.5f) * 0.018f;
                AddLimb("Finger", avatar, new Vector3(fingerX, 0.57f, 0.065f), new Vector3(fingerX + side * 0.012f, 0.57f - fingerLength, 0.07f), 0.017f, 0.012f, skinLight);
            }
            AddLimb("Thumb", avatar, new Vector3(wristX - side * 0.055f, 0.63f, 0.06f), new Vector3(wristX - side * 0.11f, 0.56f, 0.075f), 0.026f, 0.018f, skin);

            var hipX = side * (isFemale ? 0.19f : 0.16f);
            var kneeX = side * (isFemale ? 0.205f : 0.18f);
            if (outfit != "sport-joggers")
            {
                AddEllipsoid("Upper leg", avatar, new Vector3(hipX, 0.48f, 0f), new Vector3(isFemale ? 0.15f : 0.14f, 0.29f, 0.15f), skin);
                AddEllipsoid("Knee", avatar, new Vector3(kneeX, 0.22f, 0.01f), new Vector3(0.083f, 0.09f, 0.09f), skinLight);
                AddLimb("Calf", avatar, new Vector3(kneeX, 0.19f, 0f), new Vector3(side * 0.19f, 0.075f, 0.01f), 0.082f, 0.052f, skin);
            }

            if (outfit == "sport-joggers")
            {
                var trouser = AddLoft("Jogger leg", avatar, new[]
                {
                    new Profile(0.02f, 0.092f, 0.095f),
                    new Profile(0.12f, 0.103f, 0.108f),
                    new Profile(0.28f, 0.112f, 0.12f),
                    new Profile(0.48f, 0.14f, 0.147f),
                    new Profile(0.68f, isFemale ? 0.16f : 0.153f, 0.165f),
                    new Profile(0.82f, isFemale ? 0.165f : 0.157f, 0.17f),
                }, darkFabric);
                trouser.transform.localPosition = new Vector3(hipX, 0.05f, 0f);
            }
            else
            {
                AddEllipsoid("Shorts leg", avatar, new Vector3(hipX, 0.69f, 0f), new Vector3(isFemale ? 0.16f : 0.15f, 0.17f, 0.162f), darkFabric);
            }

            AddEllipsoid("Trainer midsole", avatar, new Vector3(side * 0.19f, 0.045f, 0.07f), new Vector3(0.12f, 0.045f, 0.22f), sole);
            AddEllipsoid("Trainer upper", avatar, new Vector3(side * 0.19f, 0.09f, 0.045f), new Vector3(0.105f, 0.085f, 0.2f), shoe);
            AddEllipsoid("Trainer toe", avatar, new Vector3(side * 0.19f, 0.085f, 0.17f), new Vector3(0.095f, 0.07f, 0.1f), shoe);
            AddLimb("Trainer lace", avatar, new Vector3(side * 0.19f - 0.035f, 0.155f, 0.04f), new Vector3(side * 0.19f + 0.035f, 0.155f, 0.12f), 0.012f, 0.012f, sole);
        }

        AddLimb("Neck", avatar, new Vector3(0f, 1.47f, 0f), new Vector3(0f, 1.65f, 0f), 0.105f, 0.095f, skin);
        AddLoft("Shorts drawcord", avatar, new[]
        {
            new Profile(0.89f, hip * 1.16f, 0.241f),
            new Profile(0.905f, hip * 1.16f, 0.242f),
        }, trim);
        AddEllipsoid("Chest mark", avatar, new Vector3(0.17f, 1.37f, 0.225f), new Vector3(0.045f, 0.018f, 0.012f), trim);
    }

    private void CreateHead(bool isFemale, Material skin, Material skinLight, Material hair, Material eyeWhite, Material eyeDark, Material lip, Material accent)
    {
        var head = new GameObject("Head").transform;
        head.SetParent(avatar, false);
        head.localPosition = new Vector3(0f, 1.73f, 0f);
        head.localScale = new Vector3(0.88f, 0.9f, 0.92f);

        AddEllipsoid("Skull", head, new Vector3(0f, 0.04f, 0f), new Vector3(0.16f, 0.205f, 0.145f), skin);
        AddEllipsoid("Jaw", head, new Vector3(0f, -0.075f, 0.026f), new Vector3(isFemale ? 0.105f : 0.118f, 0.105f, 0.116f), skinLight);
        AddEllipsoid("Chin", head, new Vector3(0f, -0.125f, 0.07f), new Vector3(0.072f, 0.043f, 0.066f), skin);
        AddEllipsoid("Hair cap", head, new Vector3(0f, 0.135f, -0.005f), new Vector3(0.164f, 0.108f, 0.15f), hair);

        for (var side = -1; side <= 1; side += 2)
        {
            AddEllipsoid("Ear", head, new Vector3(side * 0.158f, 0.025f, 0f), new Vector3(0.035f, 0.065f, 0.045f), skin);
            AddEllipsoid("Eye socket", head, new Vector3(side * 0.062f, 0.045f, 0.127f), new Vector3(0.043f, 0.028f, 0.02f), skin);
            AddEllipsoid("Eye", head, new Vector3(side * 0.062f, 0.045f, 0.144f), new Vector3(0.026f, 0.018f, 0.012f), eyeWhite);
            AddEllipsoid("Iris", head, new Vector3(side * 0.062f, 0.045f, 0.155f), new Vector3(0.011f, 0.014f, 0.006f), eyeDark);
            var brow = AddEllipsoid("Brow", head, new Vector3(side * 0.064f, 0.082f, 0.132f), new Vector3(0.047f, 0.012f, 0.016f), hair);
            brow.transform.localRotation = Quaternion.Euler(0f, 0f, side * 7f);
            AddEllipsoid("Nostril", head, new Vector3(side * 0.018f, -0.055f, 0.151f), new Vector3(0.011f, 0.007f, 0.01f), skin);
        }

        AddEllipsoid("Nose bridge", head, new Vector3(0f, -0.008f, 0.137f), new Vector3(0.025f, 0.065f, 0.028f), skinLight);
        AddEllipsoid("Nose tip", head, new Vector3(0f, -0.045f, 0.16f), new Vector3(0.034f, 0.023f, 0.026f), skin);
        AddEllipsoid("Mouth", head, new Vector3(0f, -0.092f, 0.14f), new Vector3(0.039f, 0.009f, 0.012f), lip);

        if (isFemale)
        {
            AddEllipsoid("Back hair", head, new Vector3(0f, -0.005f, -0.085f), new Vector3(0.145f, 0.22f, 0.105f), hair);
            for (var side = -1; side <= 1; side += 2)
            {
                AddLimb("Hair strand", head, new Vector3(side * 0.125f, 0.1f, -0.005f), new Vector3(side * 0.15f, -0.18f, -0.045f), 0.044f, 0.035f, hair);
            }
            AddEllipsoid("Hair tie", head, new Vector3(0f, -0.075f, -0.18f), new Vector3(0.055f, 0.055f, 0.045f), accent);
        }
        else
        {
            AddEllipsoid("Side hair", head, new Vector3(-0.13f, 0.04f, 0f), new Vector3(0.035f, 0.095f, 0.12f), hair);
            AddEllipsoid("Side hair", head, new Vector3(0.13f, 0.04f, 0f), new Vector3(0.035f, 0.095f, 0.12f), hair);
        }
    }

    private static Color OutfitColor(string outfit)
    {
        switch (outfit)
        {
            case "tank-shorts": return new Color(0.12f, 0.22f, 0.27f);
            case "sport-joggers": return new Color(0.21f, 0.39f, 0.32f);
            default: return new Color(0.78f, 0.77f, 0.72f);
        }
    }

    private Material CreateMaterial(Color color, float smoothness)
    {
        if (surfaceShader == null)
        {
            throw new InvalidOperationException("The avatar surface shader was not included in the Unity scene.");
        }
        var material = new Material(surfaceShader);
        material.color = color;
        material.SetFloat("_Glossiness", smoothness);
        return material;
    }

    private static void SetMaterial(GameObject target, Material material)
    {
        var renderer = target.GetComponent<Renderer>();
        if (renderer != null) renderer.sharedMaterial = material;
    }

    private static GameObject AddEllipsoid(string name, Transform parent, Vector3 position, Vector3 scale, Material material)
    {
        var part = new GameObject(name);
        part.name = name;
        part.transform.SetParent(parent, false);
        part.transform.localPosition = position;
        part.transform.localScale = scale;
        var filter = part.AddComponent<MeshFilter>();
        filter.sharedMesh = BuildSphere();
        part.AddComponent<MeshRenderer>();
        SetMaterial(part, material);
        return part;
    }

    private static Mesh BuildSphere()
    {
        const int stacks = 20;
        const int sides = 32;
        var vertices = new Vector3[(stacks + 1) * sides];
        var uv = new Vector2[vertices.Length];
        var triangles = new int[stacks * sides * 6];
        for (var stack = 0; stack <= stacks; stack++)
        {
            var phi = Mathf.PI * stack / stacks;
            var y = Mathf.Cos(phi);
            var radius = Mathf.Sin(phi);
            for (var side = 0; side < sides; side++)
            {
                var theta = Mathf.PI * 2f * side / sides;
                var index = stack * sides + side;
                vertices[index] = new Vector3(radius * Mathf.Cos(theta), y, radius * Mathf.Sin(theta));
                uv[index] = new Vector2(side / (float)sides, stack / (float)stacks);
            }
        }

        var triangleIndex = 0;
        for (var stack = 0; stack < stacks; stack++)
        {
            for (var side = 0; side < sides; side++)
            {
                var current = stack * sides + side;
                var next = stack * sides + (side + 1) % sides;
                var lower = current + sides;
                var lowerNext = next + sides;
                triangles[triangleIndex++] = current;
                triangles[triangleIndex++] = next;
                triangles[triangleIndex++] = lower;
                triangles[triangleIndex++] = next;
                triangles[triangleIndex++] = lowerNext;
                triangles[triangleIndex++] = lower;
            }
        }

        var mesh = new Mesh();
        mesh.vertices = vertices;
        mesh.uv = uv;
        mesh.triangles = triangles;
        mesh.RecalculateNormals();
        mesh.RecalculateBounds();
        return mesh;
    }

    private static GameObject AddLimb(string name, Transform parent, Vector3 start, Vector3 end, float startRadius, float endRadius, Material material)
    {
        var direction = end - start;
        var length = direction.magnitude;
        var mesh = BuildLoft(new[]
        {
            new Profile(0f, startRadius * 0.72f, startRadius * 0.72f),
            new Profile(length * 0.16f, startRadius, startRadius),
            new Profile(length * 0.52f, Mathf.Lerp(startRadius, endRadius, 0.45f), Mathf.Lerp(startRadius, endRadius, 0.45f)),
            new Profile(length * 0.86f, endRadius, endRadius),
            new Profile(length, endRadius * 0.7f, endRadius * 0.7f),
        }, 20);
        var part = new GameObject(name);
        part.transform.SetParent(parent, false);
        part.transform.localPosition = start;
        part.transform.localRotation = Quaternion.FromToRotation(Vector3.up, direction.normalized);
        var filter = part.AddComponent<MeshFilter>();
        filter.sharedMesh = mesh;
        var renderer = part.AddComponent<MeshRenderer>();
        renderer.sharedMaterial = material;
        return part;
    }

    private static GameObject AddLoft(string name, Transform parent, Profile[] profiles, Material material)
    {
        var part = new GameObject(name);
        part.transform.SetParent(parent, false);
        var filter = part.AddComponent<MeshFilter>();
        filter.sharedMesh = BuildLoft(profiles, MeshSides);
        var renderer = part.AddComponent<MeshRenderer>();
        renderer.sharedMaterial = material;
        return part;
    }

    private static Mesh BuildLoft(Profile[] controls, int sides)
    {
        const int stepsPerSegment = 5;
        var ringCount = (controls.Length - 1) * stepsPerSegment + 1;
        var vertices = new Vector3[ringCount * sides];
        var uv = new Vector2[vertices.Length];
        var triangles = new int[(ringCount - 1) * sides * 6];
        var vertexIndex = 0;

        for (var ring = 0; ring < ringCount; ring++)
        {
            var segment = Mathf.Min(ring / stepsPerSegment, controls.Length - 2);
            var amount = ring == ringCount - 1 ? 1f : (ring % stepsPerSegment) / (float)stepsPerSegment;
            var a = controls[Mathf.Max(0, segment - 1)];
            var b = controls[segment];
            var c = controls[segment + 1];
            var d = controls[Mathf.Min(controls.Length - 1, segment + 2)];
            var y = Catmull(a.y, b.y, c.y, d.y, amount);
            var radiusX = Mathf.Max(0.001f, Catmull(a.x, b.x, c.x, d.x, amount));
            var radiusZ = Mathf.Max(0.001f, Catmull(a.z, b.z, c.z, d.z, amount));

            for (var side = 0; side < sides; side++)
            {
                var angle = side * Mathf.PI * 2f / sides;
                vertices[vertexIndex] = new Vector3(Mathf.Cos(angle) * radiusX, y, Mathf.Sin(angle) * radiusZ);
                uv[vertexIndex] = new Vector2(side / (float)sides, ring / (float)(ringCount - 1));
                vertexIndex++;
            }
        }

        var triangleIndex = 0;
        for (var ring = 0; ring < ringCount - 1; ring++)
        {
            for (var side = 0; side < sides; side++)
            {
                var current = ring * sides + side;
                var next = ring * sides + (side + 1) % sides;
                var upper = current + sides;
                var upperNext = next + sides;
                triangles[triangleIndex++] = current;
                triangles[triangleIndex++] = upper;
                triangles[triangleIndex++] = next;
                triangles[triangleIndex++] = next;
                triangles[triangleIndex++] = upper;
                triangles[triangleIndex++] = upperNext;
            }
        }

        var mesh = new Mesh();
        mesh.vertices = vertices;
        mesh.uv = uv;
        mesh.triangles = triangles;
        mesh.RecalculateNormals();
        mesh.RecalculateBounds();
        return mesh;
    }

    private static float Catmull(float a, float b, float c, float d, float t)
    {
        var t2 = t * t;
        var t3 = t2 * t;
        return 0.5f * ((2f * b) + (-a + c) * t + (2f * a - 5f * b + 4f * c - d) * t2 + (-a + 3f * b - 3f * c + d) * t3);
    }
}
