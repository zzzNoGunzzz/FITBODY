# FitWorld 3D

Scene môi trường stylized được dựng bằng Blender 5.3.1. Bản đồ rộng 1.600 × 1.600 m, dùng 1 Blender unit = 1 m. Tọa độ X tăng về phía biển, Y tăng về phía bắc. Sơ đồ và tọa độ từng ô nằm trong `FitWorld_Assets/World_Plan.svg` và `World_Plan.json`.

## Tệp bàn giao

| Tệp | Nội dung |
| --- | --- |
| `FitWorld_Master.blend` | Scene có thể chỉnh sửa, mở sẵn ở camera toàn cảnh. |
| `FitWorld_Build.py` | Script dựng lại quy hoạch và toàn bộ hình học với seed cố định. |
| `FitWorld_Assets/` | Sơ đồ quy hoạch, JSON và thư viện `.blend` chứa cây, cọ và các mẫu phương tiện. Vật liệu được tạo bằng node trong Blender, không cần tải texture ngoài. |
| `FitWorld_*.png` | Render toàn cảnh, đường phố, nội thất, ven biển, công viên và góc nhìn thứ ba. |
| `FitWorld_World.glb` | Hình học tĩnh cho ứng dụng dùng glTF, gồm Three.js. |
| `FitWorld_Export.py` | Xuất lại GLB từ file Blender đang mở. |
| `FitWorld_Validate.py` | Kiểm tra collection, camera và mesh, ghi `FitWorld_Validation.json`. |

## Quy hoạch và tổ chức

Các ô phía tây và trung tâm dành cho dân cư, Downtown, thương mại và giao lưu. Khu thể thao có sân đấu, sân tập và gym. Dải phía bắc có hồ, sông và thác. Phía đông là các khu nghỉ dưỡng, đường ven biển, bến và hải đăng. Trục đường chính nằm tại X = -735, -420, -110, 200, 465 m và Y = -730, -410, -90, 230, 550, 730 m.

Trong Outliner, `Buildings`, `Roads`, `Vehicles`, `Vegetation`, `Water`, `Interiors`, `Props`, `Lighting`, `Landmarks`, `Gameplay Areas`, `Terrain` và `Cameras` nằm dưới `FITWORLD`. Các ô được đánh số theo hàng từ nam lên bắc và cột từ tây sang đông. Cây và xe dùng mesh liên kết. Kiến trúc và chi tiết tĩnh được gộp theo ô để giảm số object.

## Mở và chỉnh sửa

Mở `FitWorld_Master.blend` trong Blender. Chọn camera trong `Cameras` rồi dùng **Ctrl+Numpad 0** để đặt làm camera hiện hành. Các collection `Roofs` trong `Interiors` có thể ẩn để xem phòng. Lưu ý các phòng là không gian tầng trệt có nội thất chọn lọc. Các tòa nhà khác chủ yếu là ngoại thất. Đường cong trong `Gameplay Areas` và các empty đánh dấu tuyến, khu vực cho bước tích hợp game.

Để sửa một ô, chọn mesh mang tên ô trong `Buildings` hoặc `Interiors` và vào Edit Mode. Để thay đổi mọi cây hoặc xe cùng loại, chỉnh mesh dùng chung hoặc sửa nguồn trong thư viện rồi thay các instance. Thay đổi thủ tục bền vững khi dựng lại bằng cách sửa script.

## Dựng lại

Chạy PowerShell từ thư mục gốc repository. Ví dụ với Blender được cài ở vị trí đã dùng để dựng bản này.

```powershell
$blender = 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
$world = (Resolve-Path 'artifacts/FitWorld').Path
& $blender -b --factory-startup -t 6 --python-exit-code 1 --python "$world/FitWorld_Build.py" -- --output $world --no-render
& $blender -b --factory-startup -t 6 --python-exit-code 1 --python "$world/FitWorld_Build.py" -- --output $world --render-only
```

Lệnh đầu ghi đè scene và thư viện trong thư mục đầu ra. Lệnh thứ hai mở scene đã lưu và render sáu góc nhìn. Bỏ `--no-render` ở lệnh đầu nếu muốn dựng và render trong một lần. Dùng thư mục đầu ra khác để giữ các chỉnh sửa thủ công.

```powershell
& $blender -b --factory-startup "$world/FitWorld_Master.blend" -t 6 --python-exit-code 1 --python "$world/FitWorld_Validate.py"
& $blender -b --factory-startup "$world/FitWorld_Master.blend" -t 6 --python-exit-code 1 --python "$world/FitWorld_Export.py" -- "$world/FitWorld_World.glb"
```

## Tích hợp Three.js

Repository hiện dùng Three.js và React. GLB là bản xuất hình học tĩnh để tích hợp riêng. Tải bằng `GLTFLoader` trong ứng dụng, đặt camera và hệ thống va chạm theo tọa độ của ứng dụng. Blender chuyển trục sang hệ glTF khi xuất. Các shader noise, bump và chữ Blender không được giữ đầy đủ trong GLB. Script xuất dùng màu vật liệu cố định thay cho màu thủ tục. Ánh sáng, camera, đường cong và logic điều khiển không được xuất. Với thiết bị di động, nên chia scene theo collection hoặc ô và thêm LOD, collider, tải theo vùng trước khi đưa vào ứng dụng.

## Phạm vi kiểm tra

Scene đã được dựng, lưu, mở lại và render bằng Blender 5.3.1. Báo cáo JSON ghi số mesh, polygon duy nhất, collection và camera. Các góc nhìn đã được kiểm tra bằng ảnh render. Đây là môi trường 3D tĩnh có điểm đánh dấu tuyến đường. Chuyển động xe, điều khiển nhân vật, va chạm, hệ thống giao thông chạy theo thời gian và nội thất nhiều tầng chưa được triển khai trong game. GLB chưa được gắn vào `FitWorldScene.jsx`.
