import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowDown, ArrowLeft, ArrowRight, BarChart3, Bell, CalendarDays, Check, ChevronDown, ChevronRight, Clock3, CreditCard, Dumbbell, ExternalLink, Eye, EyeOff, Flame, Home, Layers, Lock, LogOut, Mail, Minus, Monitor, Palette, Phone, Play, Plus, RotateCcw, Search, Settings, Shield, SlidersHorizontal, Smartphone, Sparkles, Target, Timer, User, X, Youtube } from 'lucide-react';
import { apiRequest } from './api.js';
import Dashboard from './Dashboard.jsx';
import { ComboPanel, ExerciseLibraryPanel, WeekPlannerPanel } from './ExerciseLibrary.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import WorkoutHistory from './WorkoutHistory.jsx';
import WorkoutPlayer from './WorkoutPlayer.jsx';
import { TopbarMusicWidget } from './MusicPlayerBar.jsx';
import { getNextTrackIndex, getPrevTrackIndex, MUSIC_MODES } from './musicLogic.js';
import { BACKGROUND_TRACKS } from './musicTracks.js';
import { formatExerciseSets, getExercisePlan, getRepPresets, normalizeWorkoutProgress } from './workoutLogic.js';
import { DAY_LABELS, DAY_FULL_LABELS, WORKOUT_COMBOS, addToWeekPlan, buildComboExercises, buildSuggestedWeekPlan, clearWeekPlan, clearWeekPlanDay, cloneWeekPlan, getTodayDayIndex, normalizeWeekPlan, removeFromWeekPlan } from './plannerLogic.js';

const UI_THEMES = [
  { id: 'vice', label: 'Neon hồng', colors: ['#ff6eaa', '#56d9d2'] },
  { id: 'sunset', label: 'Cam hoàng hôn', colors: ['#ff875a', '#ffd166'] },
  { id: 'lagoon', label: 'Xanh biển', colors: ['#45c7dc', '#8a9cff'] },
  { id: 'lime', label: 'Xanh năng lượng', colors: ['#a7dc57', '#45d6a0'] },
];

const GROUPS = [
  { id: 'chest', label: 'Ngực', en: 'CHEST', x: 50, y: 28, side: 'front', icon: '⬤', exercises: [
    { name: 'Chống đẩy cơ bản', detail: 'Ngực · Vai · Tay sau', level: 'Cơ bản', sets: '3 hiệp × 10–15 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Chống đẩy rộng tay', detail: 'Ngực ngoài · Vai', level: 'Cơ bản', sets: '3 hiệp × 8–12 lần', equipment: 'Không cần dụng cụ', time: '7 phút' },
    { name: 'Chống đẩy dốc lên', detail: 'Ngực dưới · Tay sau', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Ghế hoặc bục thấp', time: '6 phút' },
    { name: 'Chống đẩy gối', detail: 'Ngực · Vai · Tay sau', level: 'Dễ', sets: '3 hiệp × 8–12 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Ép ngực nằm với chai nước', detail: 'Ngực · Tay sau', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Hai chai nước', time: '7 phút' },
    { name: 'Chống đẩy dốc xuống', detail: 'Ngực trên · Vai · Tay sau', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Ghế chắc chắn', time: '8 phút', description: 'Đặt bàn chân lên bục thấp, hai tay dưới vai. Hạ ngực có kiểm soát rồi đẩy lên, giữ thân người thẳng.' },
    { name: 'Chống đẩy nhịp chậm', detail: 'Ngực · Vai · Tay sau', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Không cần dụng cụ', time: '8 phút', description: 'Hạ người trong khoảng ba giây, dừng ngắn rồi đẩy lên bình thường. Giữ bụng siết và lưng thẳng.' },
    { name: 'Chống đẩy giữ đáy', detail: 'Ngực · Vai · Tay sau', level: 'Trung bình', sets: '3 hiệp × 6–8 lần', equipment: 'Không cần dụng cụ', time: '8 phút', description: 'Hạ người đến vị trí thoải mái, giữ một đến hai giây rồi đẩy lên. Không để hông chùng xuống.' },
    { name: 'Chống đẩy tay so le', detail: 'Ngực · Tay sau · Core', level: 'Trung bình', sets: '3 hiệp × 8 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '8 phút', description: 'Đặt một tay cao hơn tay kia một chút, thực hiện một lần chống đẩy rồi đổi vị trí tay. Giữ thân người ổn định.' },
    { name: 'Chống đẩy tì tường', detail: 'Ngực · Vai · Tay sau', level: 'Dễ', sets: '3 hiệp × 12–15 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Đặt hai tay lên tường ngang ngực, bước chân lùi ra sau. Gập khuỷu tay đưa ngực gần tường rồi đẩy về.' },
    { name: 'Chống đẩy tường rộng tay', detail: 'Ngực ngoài · Vai', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Đặt tay rộng hơn vai trên tường, gập khuỷu tay để đưa ngực về phía tường rồi đẩy ra. Giữ thân người thẳng.' },
    { name: 'Ép ngực đẳng trường', detail: 'Ngực · Vai trước', level: 'Dễ', sets: '3 hiệp × 20–30 giây', equipment: 'Không cần dụng cụ', time: '4 phút', description: 'Ép hai lòng bàn tay vào nhau trước ngực, giữ lực đều và thở bình thường trong suốt thời gian giữ.' },
    { name: 'Fly ngực nằm với chai nước', detail: 'Ngực · Vai trước', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Hai chai nước', time: '7 phút', description: 'Nằm ngửa, đưa hai tay lên trên ngực với khuỷu hơi cong. Mở tay sang hai bên trong tầm thoải mái rồi khép lại.' },
    { name: 'Ép ngực đứng với khăn', detail: 'Ngực · Vai', level: 'Dễ', sets: '3 hiệp × 20 giây', equipment: 'Khăn tập', time: '4 phút', description: 'Giữ khăn trước ngực, kéo hai đầu khăn sang hai bên đồng thời siết ngực. Giữ vai thư giãn và thở đều.' },
    { name: 'Chống đẩy một tay tì tường', detail: 'Ngực · Vai · Core', level: 'Trung bình', sets: '3 hiệp × 6–8 lần mỗi bên', equipment: 'Bức tường trống', time: '6 phút', description: 'Đứng gần tường, đặt một tay lên tường và tay còn lại sau lưng. Gập rồi duỗi khuỷu tay có kiểm soát, đổi bên.' },
    { name: 'Chống đẩy tay hẹp', detail: 'Ngực trong · Tay sau', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Không cần dụng cụ', time: '8 phút', description: 'Đặt hai tay gần nhau dưới ngực nhưng không cần chụm thành hình kim cương. Hạ thân người rồi đẩy lên.' },
    { name: 'Chống đẩy gối rộng tay', detail: 'Ngực ngoài · Vai', level: 'Dễ', sets: '3 hiệp × 10–12 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Chống tay rộng hơn vai và đặt đầu gối trên sàn. Hạ ngực có kiểm soát, giữ lưng thẳng rồi đẩy lên.' },
    { name: 'Pullover nằm với chai nước', detail: 'Ngực · Lưng trên', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Một chai nước nhẹ', time: '6 phút', description: 'Nằm ngửa, giữ chai nước bằng hai tay phía trên ngực. Đưa tay ra sau đầu trong tầm thoải mái rồi kéo về.' },
    { name: 'Chống đẩy người nhện', detail: 'Ngực · Vai · Core', level: 'Trung bình', sets: '3 hiệp × 6–8 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '8 phút', description: 'Khi hạ người trong tư thế chống đẩy, đưa một gối về phía khuỷu tay cùng bên. Đẩy lên, đưa chân về và đổi bên.' },
    { name: 'Chống đẩy dốc lên rộng tay', detail: 'Ngực · Vai', level: 'Dễ', sets: '3 hiệp × 10–12 lần', equipment: 'Bàn hoặc bục chắc chắn', time: '6 phút', description: 'Đặt tay rộng hơn vai trên mặt bục chắc chắn, lùi chân để thân người thẳng. Hạ ngực về bục rồi đẩy lên.' },
  ] },
  { id: 'shoulders', label: 'Vai', en: 'SHOULDERS', x: 38, y: 18, side: 'front', icon: '⬡', exercises: [
    { name: 'Pike push-up', detail: 'Vai · Tay sau', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Nâng tay ngang', detail: 'Vai giữa', level: 'Cơ bản', sets: '3 hiệp × 12–15 lần', equipment: 'Chai nước (tùy chọn)', time: '6 phút' },
    { name: 'Chạm vai plank', detail: 'Vai · Core', level: 'Cơ bản', sets: '3 hiệp × 20 lần', equipment: 'Không cần dụng cụ', time: '5 phút' },
    { name: 'Nâng tay trước', detail: 'Vai trước', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Chai nước (tùy chọn)', time: '6 phút' },
    { name: 'Xoay ngoài vai nằm nghiêng', detail: 'Vai sau · Cơ xoay vai', level: 'Dễ', sets: '3 hiệp × 10–12 lần mỗi bên', equipment: 'Chai nước nhẹ (tùy chọn)', time: '6 phút' },
    { name: 'Xoay vòng vai nhỏ', detail: 'Vai · Cơ quanh khớp vai', level: 'Dễ', sets: '3 hiệp × 20 giây mỗi chiều', equipment: 'Không cần dụng cụ', time: '4 phút', description: 'Dang tay sang hai bên ở tầm thấp và vẽ vòng tròn nhỏ, chậm. Đổi chiều, dừng nếu thấy đau hoặc khó chịu.' },
    { name: 'Trượt tay trên tường', detail: 'Vai · Lưng trên', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Tựa lưng vào tường, đặt cẳng tay lên tường rồi trượt tay lên cao trong tầm thoải mái và hạ xuống.' },
    { name: 'Wall angel', detail: 'Vai sau · Lưng trên', level: 'Cơ bản', sets: '3 hiệp × 8–10 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Tựa lưng vào tường, đặt tay tạo hình chữ W. Trượt tay lên thành chữ Y rồi trở lại, không cố ép nếu vai căng.' },
    { name: 'Nâng tay chữ Y đứng', detail: 'Vai · Lưng trên', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đứng thẳng, nâng hai tay chếch lên tạo hình chữ Y, ngón cái hướng lên. Hạ tay chậm và tránh nhún vai.' },
    { name: 'Nâng tay chữ T nằm sấp', detail: 'Vai sau · Lưng trên', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp, dang hai tay sang ngang thành chữ T và nâng nhẹ khỏi sàn. Siết nhẹ bả vai rồi hạ xuống.' },
    { name: 'Nâng tay chữ W nằm sấp', detail: 'Vai sau · Lưng trên', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp, gập khuỷu tay tạo hình chữ W. Nâng nhẹ khuỷu tay và bàn tay, siết bả vai rồi hạ xuống.' },
    { name: 'Dang tay sau với chai nước', detail: 'Vai sau · Lưng trên', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Hai chai nước nhẹ', time: '6 phút', description: 'Gập hông nhẹ, giữ lưng trung lập và cầm chai nước. Dang tay sang hai bên rồi hạ xuống chậm.' },
    { name: 'Nâng tay chéo chữ X', detail: 'Vai · Lưng trên', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đứng thẳng, lần lượt nâng một tay chếch lên trên và tay kia chếch xuống dưới thành hình chữ X, rồi đổi bên.' },
    { name: 'Đẩy vai với chai nước', detail: 'Vai trước · Vai giữa · Tay sau', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Hai chai nước nhẹ', time: '7 phút', description: 'Đưa chai nước lên ngang vai, lòng bàn tay hướng về trước. Đẩy lên cao trong tầm thoải mái rồi hạ về.' },
    { name: 'Đẩy vai luân phiên', detail: 'Vai · Core', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Hai chai nước nhẹ', time: '7 phút', description: 'Giữ chai nước ngang vai, lần lượt đẩy từng tay lên cao. Siết bụng để hạn chế nghiêng người.' },
    { name: 'Giữ tư thế Pike', detail: 'Vai · Tay sau · Core', level: 'Trung bình', sets: '3 hiệp × 20–30 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Chống tay và chân xuống sàn, nâng hông thành chữ V ngược. Giữ vai hoạt động và phân bố lực đều hai tay.' },
    { name: 'Plank lên xuống', detail: 'Vai · Tay sau · Core', level: 'Trung bình', sets: '3 hiệp × 8 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '7 phút', description: 'Từ plank cẳng tay, lần lượt chống từng tay lên thành plank cao rồi hạ xuống. Giữ hông ít xoay nhất có thể.' },
    { name: 'Chống đẩy bả vai', detail: 'Vai · Lưng trên · Core', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Không cần dụng cụ', time: '6 phút', description: 'Vào tư thế plank cao, giữ khuỷu tay thẳng. Hạ ngực nhẹ giữa hai vai rồi đẩy bả vai ra xa nhau.' },
    { name: 'Kéo khăn qua đầu', detail: 'Vai · Lưng trên', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Khăn tập', time: '5 phút', description: 'Giữ khăn với hai tay rộng, nâng qua đầu rồi đưa ra sau trong tầm vai thoải mái. Giữ khuỷu tay mềm và không ép quá mức.' },
    { name: 'Giữ tay chữ T', detail: 'Vai giữa · Vai sau', level: 'Dễ', sets: '3 hiệp × 15–20 giây', equipment: 'Không cần dụng cụ', time: '4 phút', description: 'Dang tay ngang vai, lòng bàn tay hướng xuống và giữ tư thế. Thả lỏng cổ, thở đều, hạ tay nếu mỏi.' },
  ] },
  { id: 'arms', label: 'Tay', en: 'ARMS', x: 31, y: 29, side: 'front', icon: '💪', exercises: [
    { name: 'Dip với ghế', detail: 'Tay sau · Vai', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Ghế chắc chắn', time: '7 phút' },
    { name: 'Curl tay với chai nước', detail: 'Tay trước', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Chai nước', time: '6 phút' },
    { name: 'Chống đẩy kim cương', detail: 'Tay sau · Ngực', level: 'Trung bình', sets: '3 hiệp × 6–10 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Duỗi tay sau qua đầu', detail: 'Tay sau', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Một chai nước', time: '6 phút' },
    { name: 'Cuốn búa với chai nước', detail: 'Tay trước · Cẳng tay', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Hai chai nước', time: '6 phút' },
    { name: 'Đá tay sau với chai nước', detail: 'Tay sau', level: 'Cơ bản', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Một chai nước nhẹ', time: '6 phút', description: 'Gập người nhẹ, giữ khuỷu tay sát thân. Duỗi cẳng tay ra sau rồi gập lại chậm, không vung vai.' },
    { name: 'Curl tay tập trung', detail: 'Tay trước', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần mỗi bên', equipment: 'Chai nước', time: '6 phút', description: 'Ngồi vững, tựa khuỷu tay vào mặt trong đùi. Cuốn chai nước lên gần vai rồi hạ xuống có kiểm soát.' },
    { name: 'Curl tay ngược', detail: 'Cẳng tay · Tay trước', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Hai chai nước nhẹ', time: '6 phút', description: 'Cầm chai nước với lòng bàn tay hướng xuống. Gập khuỷu tay đưa chai lên rồi hạ chậm, giữ cổ tay thẳng.' },
    { name: 'Cuốn cổ tay', detail: 'Cẳng tay', level: 'Dễ', sets: '3 hiệp × 15 lần', equipment: 'Chai nước nhẹ', time: '5 phút', description: 'Ngồi, đặt cẳng tay lên đùi và để cổ tay vượt mép gối. Cuốn cổ tay lên rồi hạ xuống nhẹ nhàng.' },
    { name: 'Duỗi cổ tay ngược', detail: 'Cẳng tay · Cổ tay', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Chai nước nhẹ', time: '5 phút', description: 'Đặt cẳng tay lên đùi, lòng bàn tay úp. Nâng mu bàn tay lên trong tầm thoải mái rồi hạ từ từ.' },
    { name: 'Giữ cuốn tay đẳng trường', detail: 'Tay trước · Cẳng tay', level: 'Dễ', sets: '3 hiệp × 20 giây mỗi bên', equipment: 'Chai nước nhẹ', time: '5 phút', description: 'Giữ chai nước khi khuỷu tay gập khoảng 90 độ. Giữ thân người yên và đổi tay sau mỗi lượt.' },
    { name: 'Duỗi tay sau nằm với chai nước', detail: 'Tay sau', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Hai chai nước nhẹ', time: '6 phút', description: 'Nằm ngửa, giữ chai nước phía trên vai. Gập khuỷu để hạ chai cạnh đầu rồi duỗi tay trở lại.' },
    { name: 'Cuốn tay kháng lực bằng khăn', detail: 'Tay trước · Cẳng tay', level: 'Dễ', sets: '3 hiệp × 15–20 giây', equipment: 'Khăn tập', time: '5 phút', description: 'Đứng lên giữa khăn và giữ hai đầu khăn. Kéo tay lên trong khi chân tạo lực cản nhẹ, giữ khuỷu sát thân.' },
    { name: 'Duỗi tay sau tì tường', detail: 'Tay sau · Vai', level: 'Dễ', sets: '3 hiệp × 10–12 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Đứng cách tường một bước, đặt hai tay lên tường ngang trán. Gập khuỷu đưa người về trước rồi đẩy ra.' },
    { name: 'Curl tay chéo thân', detail: 'Tay trước · Cẳng tay', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Hai chai nước nhẹ', time: '6 phút', description: 'Cầm chai nước, lòng bàn tay hướng vào trong. Cuốn tay chéo về phía vai đối diện rồi hạ chậm.' },
    { name: 'Curl Zottman với chai nước', detail: 'Tay trước · Cẳng tay', level: 'Trung bình', sets: '3 hiệp × 8–10 lần', equipment: 'Hai chai nước nhẹ', time: '7 phút', description: 'Cuốn chai lên với lòng bàn tay hướng lên, xoay cổ tay hướng xuống ở đỉnh rồi hạ chậm. Dùng tải nhẹ.' },
    { name: 'Duỗi một tay sau qua đầu', detail: 'Tay sau', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Một chai nước nhẹ', time: '6 phút', description: 'Cầm một chai nước trên đầu bằng một tay, gập khuỷu hạ chai sau đầu rồi duỗi tay lên. Giữ khuỷu ổn định.' },
    { name: 'Kẹp khăn trước ngực', detail: 'Tay trước · Ngực', level: 'Dễ', sets: '3 hiệp × 20 giây', equipment: 'Khăn tập', time: '4 phút', description: 'Giữ khăn trước ngực, kéo hai đầu khăn ra ngoài trong khi vẫn giữ khuỷu gập. Duy trì lực vừa phải và thở đều.' },
    { name: 'Chống đẩy tay hẹp vào tường', detail: 'Tay sau · Ngực', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Đặt hai tay gần nhau trên tường ngang ngực. Gập khuỷu tay sát thân để đưa người về phía tường rồi đẩy ra.' },
    { name: 'Gập cổ tay với khăn', detail: 'Cẳng tay · Cổ tay', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Khăn tập', time: '5 phút', description: 'Nắm khăn bằng hai tay và kéo nhẹ hai đầu ngược chiều nhau. Gập rồi duỗi cổ tay có kiểm soát, không giật mạnh.' },
  ] },
  { id: 'core', label: 'Bụng & Core', en: 'CORE', x: 50, y: 35, side: 'front', icon: '⬧', exercises: [
    { name: 'Plank cơ bản', detail: 'Bụng · Core toàn thân', level: 'Cơ bản', sets: '3 hiệp × 30–45 giây', equipment: 'Không cần dụng cụ', time: '5 phút' },
    { name: 'Gập bụng', detail: 'Cơ bụng trên', level: 'Cơ bản', sets: '3 hiệp × 15 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Dead bug', detail: 'Core sâu · Lưng dưới', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút' },
    { name: 'Plank nghiêng', detail: 'Cơ liên sườn · Core', level: 'Trung bình', sets: '3 hiệp × 20–30 giây mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Nâng gối co bụng', detail: 'Bụng dưới · Core', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Gập bụng đạp xe', detail: 'Bụng · Cơ liên sườn', level: 'Cơ bản', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '7 phút', description: 'Nằm ngửa, đưa khuỷu tay về phía gối đối diện trong khi duỗi chân còn lại. Xoay từ thân người, không kéo cổ.' },
    { name: 'Gập bụng ngược', detail: 'Bụng dưới · Core', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm ngửa, co gối và kéo gối về phía ngực bằng cơ bụng. Hạ chân chậm, tránh đung đưa.' },
    { name: 'Chạm mũi chân', detail: 'Bụng trên · Core', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm ngửa, nâng chân hướng lên trên. Nâng vai và đưa tay về phía mũi chân, sau đó hạ vai từ từ.' },
    { name: 'Chạm gót nằm ngửa', detail: 'Cơ liên sườn · Bụng', level: 'Dễ', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm ngửa co gối, nâng nhẹ vai khỏi sàn. Nghiêng người lần lượt chạm tay vào gót chân hai bên.' },
    { name: 'Đá chân nhỏ', detail: 'Bụng dưới · Core', level: 'Cơ bản', sets: '3 hiệp × 20 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm ngửa, siết bụng và luân phiên nâng hạ hai chân trong tầm kiểm soát. Giữ lưng dưới áp nhẹ xuống sàn.' },
    { name: 'Đá chân cắt kéo', detail: 'Bụng dưới · Đùi trước', level: 'Cơ bản', sets: '3 hiệp × 20 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm ngửa, nâng chân khỏi sàn và luân phiên bắt chéo chân. Giữ chuyển động nhỏ, dừng nếu lưng dưới khó chịu.' },
    { name: 'Xoay thân ngồi', detail: 'Cơ liên sườn · Core', level: 'Cơ bản', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '6 phút', description: 'Ngồi co gối, ngả nhẹ thân người với lưng thẳng. Xoay vai sang hai bên có kiểm soát, không vặn mạnh vùng lưng.' },
    { name: 'Mountain climber', detail: 'Core · Vai · Tim mạch', level: 'Trung bình', sets: '3 hiệp × 20 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Vào tư thế plank cao, lần lượt kéo gối về phía ngực. Giữ vai trên cổ tay và điều chỉnh tốc độ phù hợp.' },
    { name: 'Mountain climber chéo', detail: 'Cơ liên sườn · Core · Vai', level: 'Trung bình', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Từ plank cao, đưa gối chéo về phía khuỷu tay đối diện rồi đổi bên. Giữ thân người ổn định.' },
    { name: 'Hollow hold', detail: 'Bụng · Core sâu', level: 'Trung bình', sets: '3 hiệp × 15–25 giây', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm ngửa, siết bụng và nâng nhẹ vai cùng chân khỏi sàn. Co gối để giảm độ khó, giữ lưng dưới áp sàn.' },
    { name: 'Co gối ngồi', detail: 'Bụng dưới · Core', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Ngồi hơi ngả người, chống tay nhẹ phía sau. Co hai gối về ngực rồi duỗi ra mà không để chân chạm sàn.' },
    { name: 'Gập bụng nghiêng đứng', detail: 'Cơ liên sườn · Core', level: 'Dễ', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đứng thẳng, đặt tay sau đầu. Nâng gối sang bên và hạ khuỷu tay cùng phía về gần nhau, rồi đổi bên.' },
    { name: 'Bear plank giữ tĩnh', detail: 'Core · Vai · Đùi', level: 'Cơ bản', sets: '3 hiệp × 20–30 giây', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Ở tư thế bốn điểm, nâng đầu gối khỏi sàn vài centimet. Giữ lưng phẳng, bụng siết và thở đều.' },
    { name: 'Plank kéo gối về khuỷu', detail: 'Bụng · Cơ liên sườn · Vai', level: 'Trung bình', sets: '3 hiệp × 8 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Từ plank cao, đưa một gối về phía khuỷu cùng bên rồi trở lại. Giữ hông ổn định và đổi bên.' },
    { name: 'Plank chạm đầu gối', detail: 'Core · Vai', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Giữ tư thế plank cao, lần lượt hạ một gối chạm nhẹ sàn rồi nâng lên. Siết bụng để giữ lưng trung lập.' },
    { name: 'Gập bụng chữ V co gối', detail: 'Bụng · Core', level: 'Trung bình', sets: '3 hiệp × 8–10 lần', equipment: 'Thảm tập (tùy chọn)', time: '7 phút', description: 'Ngồi ngả nhẹ, đồng thời nâng thân và kéo gối về phía ngực. Co gối để kiểm soát động tác và giữ thăng bằng.' },
  ] },
  { id: 'legs', label: 'Chân', en: 'LEGS', x: 43, y: 61, side: 'front', icon: '🦵', exercises: [
    { name: 'Squat cơ bản', detail: 'Đùi trước · Mông', level: 'Cơ bản', sets: '3 hiệp × 12–15 lần', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Lunge tại chỗ', detail: 'Đùi · Mông · Thăng bằng', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '8 phút' },
    { name: 'Glute bridge', detail: 'Mông · Đùi sau', level: 'Cơ bản', sets: '3 hiệp × 15 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Ngồi dựa tường', detail: 'Đùi trước · Mông', level: 'Cơ bản', sets: '3 hiệp × 30–45 giây', equipment: 'Bức tường trống', time: '6 phút' },
    { name: 'Nhón gót đứng', detail: 'Bắp chân', level: 'Cơ bản', sets: '3 hiệp × 15 lần', equipment: 'Không cần dụng cụ', time: '5 phút' },
    { name: 'Sumo squat', detail: 'Đùi trong · Mông', level: 'Cơ bản', sets: '3 hiệp × 12–15 lần', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Đứng rộng hơn vai, mũi chân hướng chéo ra ngoài. Hạ hông giữa hai chân rồi đứng lên, giữ gối cùng hướng mũi chân.' },
    { name: 'Squat nhún ngắn', detail: 'Đùi trước · Mông', level: 'Trung bình', sets: '3 hiệp × 12 lần', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Hạ xuống tư thế squat vừa phải rồi nhún lên xuống trong biên độ nhỏ. Giữ gót chân trên sàn và lưng trung lập.' },
    { name: 'Lunge lùi', detail: 'Đùi · Mông · Thăng bằng', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Bước một chân ra sau, hạ người trong tầm thoải mái rồi đẩy chân trước để đứng lên. Đổi bên và giữ thân người thẳng.' },
    { name: 'Lunge ngang', detail: 'Đùi trong · Mông', level: 'Cơ bản', sets: '3 hiệp × 8–10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Bước rộng sang một bên, đẩy hông ra sau và gập gối chân bước. Chân còn lại duỗi thoải mái, rồi đẩy về giữa.' },
    { name: 'Split squat tại chỗ', detail: 'Đùi trước · Mông', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Đứng hai chân trước sau, hạ hông thẳng xuống trong tầm kiểm soát rồi đứng lên. Giữ bàn chân trước ổn định.' },
    { name: 'Bước lên bục thấp', detail: 'Đùi · Mông · Bắp chân', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Bục thấp chắc chắn', time: '7 phút', description: 'Bước một chân lên bục thấp chắc chắn, đẩy người đứng lên rồi bước xuống chậm. Đổi chân dẫn và giữ bục không trượt.' },
    { name: 'Glute bridge một chân', detail: 'Mông · Đùi sau · Core', level: 'Trung bình', sets: '3 hiệp × 8–10 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '7 phút', description: 'Nằm ngửa co một gối, chân kia nâng nhẹ. Siết mông nâng hông, giữ hông cân bằng rồi hạ xuống.' },
    { name: 'Đá chân sau', detail: 'Mông · Đùi sau', level: 'Dễ', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Ở tư thế bốn điểm, siết mông đưa một chân ra sau và lên nhẹ, giữ gối cong. Hạ xuống có kiểm soát rồi đổi bên.' },
    { name: 'Mở gối ngang', detail: 'Mông bên · Hông', level: 'Dễ', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Ở tư thế bốn điểm, giữ gối gập và mở một chân sang bên trong tầm thoải mái. Giữ hông ổn định rồi đổi bên.' },
    { name: 'Nâng chân nằm nghiêng', detail: 'Mông bên · Đùi ngoài', level: 'Dễ', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm nghiêng, duỗi chân trên và nâng lên vừa phải rồi hạ chậm. Giữ mũi chân hướng về trước, đổi bên.' },
    { name: 'Nhón gót một chân', detail: 'Bắp chân · Cổ chân', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần mỗi bên', equipment: 'Ghế hoặc tường để vịn', time: '5 phút', description: 'Đứng một chân, vịn nhẹ để giữ thăng bằng. Nâng gót lên rồi hạ xuống chậm, đổi chân sau mỗi hiệp.' },
    { name: 'Đi bộ gót chân nâng', detail: 'Bắp chân · Cổ chân', level: 'Dễ', sets: '3 hiệp × 20 bước', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đi những bước ngắn với gót chân nâng khỏi sàn, giữ người thẳng và bước trong không gian an toàn.' },
    { name: 'Cuộn gân kheo bằng bước chân', detail: 'Đùi sau · Mông', level: 'Trung bình', sets: '3 hiệp × 6–8 lần', equipment: 'Thảm tập (tùy chọn)', time: '7 phút', description: 'Nằm ngửa co gối, nâng hông nhẹ. Từ từ bước từng gót chân ra xa rồi bước về, dừng nếu mất kiểm soát.' },
    { name: 'Hip hinge một chân', detail: 'Đùi sau · Mông · Thăng bằng', level: 'Trung bình', sets: '3 hiệp × 8 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút', description: 'Đứng một chân, hơi gập gối và đẩy hông ra sau khi thân nghiêng về trước. Trở lại bằng cách siết mông, đổi bên.' },
    { name: 'Clamshell mở gối', detail: 'Mông bên · Hông', level: 'Dễ', sets: '3 hiệp × 12 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm nghiêng, co gối và giữ hai bàn chân chạm nhau. Mở gối trên lên rồi hạ chậm, không xoay hông ra sau.' },
    { name: 'Squat giữ tĩnh', detail: 'Đùi trước · Mông · Core', level: 'Cơ bản', sets: '3 hiệp × 20–30 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Hạ vào tư thế squat thoải mái và giữ, đầu gối hướng cùng mũi chân. Đứng lên nếu tư thế gây đau hoặc mất ổn định.' },
  ] },
  { id: 'back', label: 'Lưng', en: 'BACK', x: 50, y: 34, side: 'back', icon: '🦴', exercises: [
    { name: 'Superman hold', detail: 'Lưng dưới · Mông', level: 'Cơ bản', sets: '3 hiệp × 20–30 giây', equipment: 'Thảm tập (tùy chọn)', time: '6 phút' },
    { name: 'Bird dog', detail: 'Lưng · Core · Thăng bằng', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Không cần dụng cụ', time: '7 phút' },
    { name: 'Reverse snow angel', detail: 'Lưng trên · Vai sau', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Không cần dụng cụ', time: '6 phút' },
    { name: 'Gập hông không tạ', detail: 'Lưng dưới · Đùi sau · Mông', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Không cần dụng cụ', time: '6 phút' },
    { name: 'Nâng tay chữ Y-T-W', detail: 'Lưng trên · Vai sau', level: 'Cơ bản', sets: '3 hiệp × 8 vòng', equipment: 'Thảm tập (tùy chọn)', time: '7 phút' },
    { name: 'Prone cobra', detail: 'Lưng trên · Vai sau', level: 'Dễ', sets: '3 hiệp × 15–20 giây', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp, tay dọc thân và lòng bàn tay hướng xuống. Nâng nhẹ ngực, xoay vai mở ra và siết bả vai.' },
    { name: 'Bơi trên sàn', detail: 'Lưng trên · Lưng dưới', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm sấp, nâng nhẹ tay và chân đối diện rồi đổi bên như động tác bơi. Giữ cổ trung lập và chuyển động nhỏ.' },
    { name: 'Nâng tay chữ W', detail: 'Lưng trên · Vai sau', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp, gập khuỷu tạo chữ W và nâng nhẹ tay khỏi sàn. Siết bả vai rồi hạ xuống chậm.' },
    { name: 'Nâng tay chữ Y', detail: 'Lưng trên · Vai sau', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp với tay chếch qua đầu tạo chữ Y. Nâng tay nhẹ khỏi sàn, giữ cổ thư giãn rồi hạ xuống.' },
    { name: 'Nâng tay chữ T', detail: 'Lưng trên · Vai sau', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp, dang tay sang ngang thành chữ T. Nâng nhẹ tay và siết bả vai, tránh nhún vai về phía tai.' },
    { name: 'Superman kéo khuỷu', detail: 'Lưng trên · Lưng dưới', level: 'Cơ bản', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Nằm sấp, nâng nhẹ ngực và tay. Kéo khuỷu về phía hông như động tác chèo rồi duỗi tay ra trước.' },
    { name: 'Kéo khăn ngồi', detail: 'Lưng giữa · Tay trước', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Khăn tập', time: '6 phút', description: 'Ngồi duỗi chân, vòng khăn quanh bàn chân và giữ hai đầu. Kéo khuỷu về sau trong khi khăn tạo lực cản nhẹ.' },
    { name: 'Kéo ba lô cúi người', detail: 'Lưng giữa · Tay trước', level: 'Cơ bản', sets: '3 hiệp × 10–12 lần', equipment: 'Ba lô nhẹ', time: '7 phút', description: 'Gập hông với lưng trung lập, cầm ba lô nhẹ và kéo về phía bụng. Hạ xuống chậm, không giật người.' },
    { name: 'Kéo ba lô một tay', detail: 'Lưng giữa · Tay trước', level: 'Cơ bản', sets: '3 hiệp × 10 lần mỗi bên', equipment: 'Ba lô nhẹ · Ghế chắc chắn', time: '7 phút', description: 'Một tay chống lên ghế chắc chắn, tay kia kéo ba lô nhẹ về phía hông. Giữ lưng ổn định rồi đổi bên.' },
    { name: 'Kéo khăn đẳng trường', detail: 'Lưng giữa · Vai sau', level: 'Dễ', sets: '3 hiệp × 20 giây', equipment: 'Khăn tập', time: '5 phút', description: 'Giữ khăn trước ngực, kéo hai đầu ra ngoài và đồng thời đưa khuỷu tay ra sau. Siết bả vai, giữ nhịp thở đều.' },
    { name: 'Kéo khuỷu nằm sấp', detail: 'Lưng trên · Vai sau', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Nằm sấp, đặt tay cạnh đầu. Kéo khuỷu về phía hông và siết bả vai, sau đó duỗi tay về trước.' },
    { name: 'Mèo-bò', detail: 'Lưng · Core · Độ linh hoạt', level: 'Dễ', sets: '3 hiệp × 8–10 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Ở tư thế bốn điểm, luân phiên cong lưng lên và hạ bụng nhẹ xuống. Di chuyển chậm theo nhịp thở, không ép biên độ.' },
    { name: 'Ép bả vai đứng', detail: 'Lưng giữa · Vai sau', level: 'Dễ', sets: '3 hiệp × 12 lần', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đứng thẳng, kéo hai bả vai nhẹ về phía nhau và giữ thoáng chốc rồi thả lỏng. Không ưỡn lưng quá mức.' },
    { name: 'Trượt tường cho lưng trên', detail: 'Lưng trên · Vai', level: 'Dễ', sets: '3 hiệp × 10 lần', equipment: 'Bức tường trống', time: '5 phút', description: 'Tựa lưng vào tường, giữ tay áp tường trong khả năng. Trượt tay lên xuống chậm, không cố nếu vai bị đau.' },
    { name: 'Kéo chai nước cúi người', detail: 'Lưng giữa · Tay trước', level: 'Cơ bản', sets: '3 hiệp × 12 lần', equipment: 'Hai chai nước', time: '6 phút', description: 'Gập hông nhẹ, giữ lưng thẳng và cầm chai nước. Kéo khuỷu tay về phía sau rồi hạ chai xuống có kiểm soát.' },
    { name: 'Tư thế em bé thư giãn lưng', detail: 'Lưng · Hông · Độ linh hoạt', level: 'Dễ', sets: '3 hiệp × 20–30 giây', equipment: 'Thảm tập (tùy chọn)', time: '4 phút', description: 'Quỳ gối, từ từ đưa hông về gót chân và vươn tay về trước trong tầm thoải mái. Thở chậm, không ép nếu đau gối.' },
  ] },
];

const NAV = [
  { label: 'Tổng quan', icon: Home },
  { label: 'Chọn bài tập', icon: Dumbbell },
  { label: 'Combo & Lịch tuần', icon: CalendarDays },
  { label: 'Lịch sử tập', icon: BarChart3 },
];

const EXERCISE_DESCRIPTIONS = {
  'Chống đẩy cơ bản': 'Hạ thân người bằng cách gập khuỷu tay, sau đó đẩy lên trở lại. Giữ cơ thể thành một đường thẳng và siết bụng trong suốt động tác.',
  'Chống đẩy rộng tay': 'Thực hiện chống đẩy với hai tay đặt rộng hơn vai. Hạ ngực có kiểm soát và tránh để khuỷu tay mở quá rộng.',
  'Chống đẩy dốc lên': 'Đặt hai tay lên ghế hoặc bục chắc chắn, giữ thân người thẳng rồi hạ ngực về phía điểm tựa trước khi đẩy lên.',
  'Chống đẩy gối': 'Chống hai tay và đầu gối xuống sàn, giữ lưng thẳng rồi hạ ngực về phía sàn và đẩy người lên. Siết bụng để tránh võng lưng.',
  'Ép ngực nằm với chai nước': 'Nằm ngửa, giữ chai nước trên ngực với khuỷu tay gập nhẹ. Đẩy hai tay lên rồi hạ chậm về hai bên ngực.',
  'Pike push-up': 'Bắt đầu ở tư thế chữ V ngược, gập khuỷu tay để đưa đầu về gần sàn rồi đẩy người trở lại. Giữ hông cao và chuyển động có kiểm soát.',
  'Nâng tay ngang': 'Đứng thẳng, nâng hai tay sang ngang đến ngang vai rồi từ từ hạ xuống. Có thể dùng chai nước nhẹ và tránh nhún vai.',
  'Chạm vai plank': 'Ở tư thế plank cao, lần lượt chạm tay vào vai đối diện. Siết bụng và hạn chế xoay hông khi đổi bên.',
  'Nâng tay trước': 'Đứng thẳng, nâng hai tay ra trước đến ngang vai rồi hạ xuống chậm. Dùng chai nước nhẹ nếu phù hợp và không ngả người.',
  'Xoay ngoài vai nằm nghiêng': 'Nằm nghiêng, giữ khuỷu tay sát thân và gập 90 độ. Xoay cẳng tay lên nhẹ nhàng rồi hạ xuống, dùng tải rất nhẹ hoặc không tải.',
  'Dip với ghế': 'Chống tay lên ghế chắc chắn phía sau, gập khuỷu tay để hạ người rồi đẩy lên. Giữ vai ổn định và không hạ quá sâu.',
  'Curl tay với chai nước': 'Giữ khuỷu tay sát thân, cuốn chai nước về phía vai rồi hạ xuống chậm rãi mà không đung đưa người.',
  'Chống đẩy kim cương': 'Đặt hai tay gần nhau dưới ngực, tạo hình kim cương bằng ngón cái và ngón trỏ. Hạ người có kiểm soát rồi đẩy lên.',
  'Duỗi tay sau qua đầu': 'Cầm một chai nước bằng hai tay phía trên đầu, gập khuỷu tay để hạ chai ra sau rồi duỗi tay trở lại. Giữ khuỷu tay hướng về trước.',
  'Cuốn búa với chai nước': 'Đứng thẳng, giữ chai nước với lòng bàn tay hướng vào nhau. Gập khuỷu tay đưa chai lên rồi hạ xuống từ từ.',
  'Plank cơ bản': 'Chống cẳng tay và mũi chân, giữ thân người thẳng, siết bụng và mông. Dừng lại nếu lưng dưới bị võng hoặc đau.',
  'Gập bụng': 'Nằm ngửa, gập gối và nâng nhẹ vai khỏi sàn bằng cơ bụng. Không kéo cổ và hạ người xuống từ từ.',
  'Dead bug': 'Nằm ngửa, giữ lưng dưới áp nhẹ xuống sàn rồi duỗi tay và chân đối diện. Trở về tư thế ban đầu và đổi bên.',
  'Plank nghiêng': 'Chống một cẳng tay, xếp chân và nâng hông để thân người tạo thành đường thẳng. Giữ vai ổn định, sau đó đổi bên.',
  'Nâng gối co bụng': 'Nằm ngửa, gập gối và nâng chân về phía thân người bằng cách siết bụng. Hạ chân chậm, giữ lưng dưới áp nhẹ xuống sàn.',
  'Squat cơ bản': 'Đứng rộng bằng vai, đẩy hông ra sau và gập gối để hạ người. Giữ ngực mở, đầu gối hướng cùng chiều mũi chân rồi đứng lên.',
  'Lunge tại chỗ': 'Bước một chân lên trước, hạ hông đến khi hai gối gập thoải mái rồi đẩy về vị trí ban đầu. Giữ thân người vững và đổi bên.',
  'Glute bridge': 'Nằm ngửa co gối, siết mông để nâng hông đến khi thân người thẳng từ vai đến gối, sau đó hạ xuống có kiểm soát.',
  'Ngồi dựa tường': 'Tựa lưng vào tường, bước chân ra trước rồi trượt xuống đến tư thế ngồi thoải mái. Giữ đầu gối trên cổ chân và lưng áp tường.',
  'Nhón gót đứng': 'Đứng thẳng, bám nhẹ vào điểm tựa nếu cần. Nâng gót lên cao, giữ thoáng chốc rồi hạ xuống có kiểm soát.',
  'Superman hold': 'Nằm sấp, siết cơ lưng và mông để nâng nhẹ tay cùng chân khỏi sàn. Giữ cổ trung lập, không cố ưỡn quá mức.',
  'Bird dog': 'Ở tư thế bốn điểm, duỗi tay và chân đối diện trong khi giữ lưng và hông ổn định. Trở về chậm rồi đổi bên.',
  'Reverse snow angel': 'Nằm sấp, nâng nhẹ tay khỏi sàn và quét tay từ cạnh hông lên qua đầu rồi trở lại. Giữ vai thư giãn và chuyển động chậm.',
  'Gập hông không tạ': 'Đứng chân rộng bằng hông, đẩy hông ra sau và hơi gập gối trong khi giữ lưng trung lập. Siết mông để đứng thẳng trở lại.',
  'Nâng tay chữ Y-T-W': 'Nằm sấp, lần lượt đưa tay thành hình chữ Y, T và W, nâng nhẹ khỏi sàn. Giữ cổ thư giãn và siết nhẹ vùng lưng trên.',
};

const HISTORY_STORAGE_KEY = 'fitbody-workout-history';
const ACTIVE_SESSION_STORAGE_KEY = 'fitbody-active-session';
const EXERCISE_CONFIGS_STORAGE_KEY = 'fitbody-exercise-configs';
const MUSIC_PREFS_STORAGE_KEY = 'fitbody-music-prefs';
const WEEK_PLAN_STORAGE_KEY = 'fitbody-week-plan';
const WEEKLY_GOAL = 4;

function getLocalDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getWorkoutStats(history) {
  const now = new Date();
  const sessions = history
    .filter((session) => (session.status || 'completed') === 'completed' && session.completedAt && !Number.isNaN(new Date(session.completedAt).getTime()))
    .sort((first, second) => new Date(second.completedAt) - new Date(first.completedAt));
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const sessionsThisWeek = sessions.filter((session) => {
    const completedAt = new Date(session.completedAt);
    return completedAt >= weekStart && completedAt <= now;
  });
  const completedDays = new Set(sessions.map((session) => getLocalDateKey(new Date(session.completedAt))));
  const currentDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!completedDays.has(getLocalDateKey(currentDay))) currentDay.setDate(currentDay.getDate() - 1);
  let streak = 0;
  while (completedDays.has(getLocalDateKey(currentDay))) {
    streak += 1;
    currentDay.setDate(currentDay.getDate() - 1);
  }

  return {
    weeklyGoal: WEEKLY_GOAL,
    sessionsThisWeek: sessionsThisWeek.length,
    minutesThisWeek: sessionsThisWeek.reduce((total, session) => total + (Number(session.durationMinutes) || 0), 0),
    streak,
    lastSession: sessions[0] || null,
  };
}

function App() {
  const [selectedId, setSelectedId] = useState('chest');
  const [currentUser, setCurrentUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [showStartup, setShowStartup] = useState(true);
  const [uiTheme, setUiTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('fitbody-ui-theme');
      return UI_THEMES.some((theme) => theme.id === savedTheme) ? savedTheme : 'vice';
    } catch {
      return 'vice';
    }
  });
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [authModal, setAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authChallenge, setAuthChallenge] = useState(null);
  const [resetToken, setResetToken] = useState('');
  const [totpSetup, setTotpSetup] = useState(null);
  const [totpCode, setTotpCode] = useState('');
  const [recoveryCodes, setRecoveryCodes] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [exerciseConfigs, setExerciseConfigs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(EXERCISE_CONFIGS_STORAGE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  });
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('fitbody-workout') || '[]'));
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]'));
  const [activeSession, setActiveSession] = useState(() => JSON.parse(localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY) || 'null'));
  const [weekPlan, setWeekPlan] = useState(() => {
    try {
      return normalizeWeekPlan(JSON.parse(localStorage.getItem(WEEK_PLAN_STORAGE_KEY) || 'null'));
    } catch {
      return normalizeWeekPlan(null);
    }
  });
  const [selectedDayIndex, setSelectedDayIndex] = useState(() => getTodayDayIndex());
  const [plannerMode, setPlannerMode] = useState('library');
  const [showWorkoutPlayer, setShowWorkoutPlayer] = useState(false);
  const [toast, setToast] = useState('');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [activeNav, setActiveNav] = useState('Tổng quan');
  const [filter, setFilter] = useState('Tất cả');
  const cloudUserIdRef = useRef(null);
  const cloudSyncTimerRef = useRef(null);
  const audioRef = useRef(null);
  const resumePlaybackOnSrcRef = useRef(false);
  const loginMusicPendingRef = useRef(false);
  const [musicPrefs, setMusicPrefs] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(MUSIC_PREFS_STORAGE_KEY) || '{}') || {};
      return {
        trackIndex: Math.max(0, Math.min(BACKGROUND_TRACKS.length - 1, Number(parsed.trackIndex) || 0)),
        mode: MUSIC_MODES.some((item) => item.id === parsed.mode) ? parsed.mode : 'rotate-all',
        volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : 0.45,
        muted: Boolean(parsed.muted),
        autoPlayOnWorkout: parsed.autoPlayOnWorkout !== false,
      };
    } catch {
      return { trackIndex: 0, mode: 'rotate-all', volume: 0.45, muted: false, autoPlayOnWorkout: true };
    }
  });
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicCurrentTime, setMusicCurrentTime] = useState(0);
  const [musicDuration, setMusicDuration] = useState(0);
  const currentTrack = BACKGROUND_TRACKS[musicPrefs.trackIndex] || BACKGROUND_TRACKS[0];
  const startMusicAfterLogin = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      loginMusicPendingRef.current = true;
      return;
    }
    loginMusicPendingRef.current = false;
    if (!audio.paused) return;
    audio.volume = musicPrefs.volume;
    audio.muted = musicPrefs.muted;
    audio.play().then(() => setMusicPlaying(true)).catch(() => {
      setMusicPlaying(false);
      setToast('Trình duyệt chưa cho phép phát nhạc tự động. Hãy bấm nút phát nhạc.');
    });
  }, [musicPrefs.muted, musicPrefs.volume]);
  const selectedGroup = GROUPS.find((group) => group.id === selectedId) || GROUPS[0];
  const weeklyStats = useMemo(() => getWorkoutStats(history), [history]);
  const totalExercisesCount = useMemo(() => GROUPS.reduce((sum, group) => sum + group.exercises.length, 0), []);
  const exercises = useMemo(() => selectedGroup.exercises.filter((exercise) => {
    const matchesText = `${exercise.name} ${exercise.detail} ${exercise.equipment}`.toLowerCase().includes(query.toLowerCase());
    const matchesLevel = filter === 'Tất cả' || exercise.level === filter;
    return matchesText && matchesLevel;
  }), [selectedGroup, query, filter]);
  const todayIndex = useMemo(() => getTodayDayIndex(), []);

  async function hydrateAccount(user) {
    const remote = await apiRequest('/account-data');
    if (remote.hasData) {
      setSaved(remote.data.saved || []);
      setHistory(remote.data.history || []);
      setActiveSession(remote.data.activeSession || null);
      if (remote.data.weekPlan) setWeekPlan(normalizeWeekPlan(remote.data.weekPlan));
    } else {
      await apiRequest('/account-data', {
        method: 'PUT',
        body: { saved, history, activeSession, weekPlan },
      });
    }
    cloudUserIdRef.current = user.id;
    setCurrentUser(user);
  }

  useEffect(() => { localStorage.setItem('fitbody-workout', JSON.stringify(saved)); }, [saved]);
  useEffect(() => { localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history)); }, [history]);
  useEffect(() => {
    if (activeSession) localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(activeSession));
    else localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
  }, [activeSession]);
  useEffect(() => { localStorage.setItem(WEEK_PLAN_STORAGE_KEY, JSON.stringify(weekPlan)); }, [weekPlan]);
  useEffect(() => { try { localStorage.removeItem('fitbody-outfit-style-v2'); localStorage.removeItem('fitbody-avatar-gender'); } catch { /* ignore */ } }, []);
  useEffect(() => { localStorage.setItem('fitbody-ui-theme', uiTheme); }, [uiTheme]);
  useEffect(() => { localStorage.setItem(EXERCISE_CONFIGS_STORAGE_KEY, JSON.stringify(exerciseConfigs)); }, [exerciseConfigs]);
  useEffect(() => { localStorage.setItem(MUSIC_PREFS_STORAGE_KEY, JSON.stringify(musicPrefs)); }, [musicPrefs]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musicPrefs.volume;
    audio.muted = musicPrefs.muted;
  }, [musicPrefs.volume, musicPrefs.muted]);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    setMusicCurrentTime(0);
    if (resumePlaybackOnSrcRef.current) {
      resumePlaybackOnSrcRef.current = false;
      audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
  }, [musicPrefs.trackIndex]);
  useEffect(() => {
    if (!loginMusicPendingRef.current || !authReady || showStartup || !currentUser) return;
    startMusicAfterLogin();
  }, [authReady, currentUser, showStartup, startMusicAfterLogin]);
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 2400); return () => clearTimeout(timer); }, [toast]);
  useEffect(() => {
    let active = true;
    const startupTimer = window.setTimeout(() => setShowStartup(false), 1800);
    async function initializeAccount() {
      try {
        const { user } = await apiRequest('/auth/me');
        if (user && active) await hydrateAccount(user);
      } catch (error) {
        if (active) setToast(error.message);
      } finally {
        if (active) setAuthReady(true);
      }
    }
    const params = new URLSearchParams(window.location.search);
    const emailToken = params.get('verifyEmail');
    const passwordToken = params.get('resetPassword');
    const authResult = params.get('auth');
    if (authResult === 'google-success') loginMusicPendingRef.current = true;
    if (emailToken) {
      setAuthModal(true);
      setAuthMode('login');
      apiRequest('/auth/verify-email', { method: 'POST', body: { token: emailToken } })
        .then((result) => setToast(result.message))
        .catch((error) => setToast(error.message));
      window.history.replaceState({}, '', window.location.pathname);
    } else if (passwordToken) {
      setResetToken(passwordToken);
      setAuthMode('reset-password');
      setAuthModal(true);
      window.history.replaceState({}, '', window.location.pathname);
    } else if (authResult === 'google-2fa') {
      setAuthChallenge('google-cookie');
      setAuthMode('two-factor');
      setAuthModal(true);
      window.history.replaceState({}, '', window.location.pathname);
    } else if (authResult) {
      setToast(authResult === 'google-success' ? 'Đăng nhập Google thành công.' : 'Không thể xác thực tài khoản Google.');
      window.history.replaceState({}, '', window.location.pathname);
    }
    void initializeAccount();
    return () => {
      active = false;
      window.clearTimeout(startupTimer);
      window.clearTimeout(cloudSyncTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!currentUser?.id || cloudUserIdRef.current !== currentUser.id) return undefined;
    window.clearTimeout(cloudSyncTimerRef.current);
    cloudSyncTimerRef.current = window.setTimeout(() => {
      apiRequest('/account-data', {
        method: 'PUT',
        body: { saved, history, activeSession, weekPlan },
      }).catch((error) => setToast(error.message));
    }, 900);
    return () => window.clearTimeout(cloudSyncTimerRef.current);
  }, [activeSession, currentUser?.id, history, saved, weekPlan]);

  useEffect(() => {
    if (activeNav !== 'Cài đặt' || !currentUser) return;
    apiRequest('/auth/sessions')
      .then(({ sessions: activeSessions }) => setSessions(activeSessions))
      .catch((error) => setToast(error.message));
  }, [activeNav, currentUser]);
  useEffect(() => {
    if (!selectedExercise && !authModal) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setSelectedExercise(null);
        setAuthModal(false);
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [selectedExercise, authModal]);

  function findBaseExercise(exercise) {
    const targetName = typeof exercise === 'string' ? exercise : exercise?.name;
    if (!targetName) return null;
    for (const group of GROUPS) {
      const found = group.exercises.find((item) => item.name === targetName);
      if (found) return { ...found, group: group.label };
    }
    return typeof exercise === 'string' ? null : exercise;
  }

  function updateExerciseConfig(exercise, patch) {
    const base = findBaseExercise(exercise);
    const currentPlan = getExercisePlan(base, exerciseConfigs[exercise.name]);
    const nextConfig = {
      sets: Math.max(1, Math.min(20, patch.sets ?? currentPlan.sets)),
      count: Math.max(1, Math.min(300, patch.count ?? currentPlan.count)),
    };
    setExerciseConfigs((prev) => ({ ...prev, [exercise.name]: nextConfig }));
    setSaved((prev) => prev.map((item) => (
      item.name === exercise.name
        ? { ...item, sets: formatExerciseSets(base, nextConfig) }
        : item
    )));
  }

  function resetExerciseConfig(exercise) {
    const base = findBaseExercise(exercise);
    setExerciseConfigs((prev) => {
      const next = { ...prev };
      delete next[exercise.name];
      return next;
    });
    setSaved((prev) => prev.map((item) => (
      item.name === exercise.name
        ? { ...item, sets: base.sets }
        : item
    )));
  }

  function toggleSave(exercise) {
    const exists = saved.some((item) => item.name === exercise.name);
    if (exists) {
      setSaved(saved.filter((item) => item.name !== exercise.name));
      setToast('Đã xóa khỏi danh sách tập');
    } else {
      const base = findBaseExercise(exercise);
      const customConfig = exerciseConfigs[exercise.name];
      const formattedSets = customConfig ? formatExerciseSets(base, customConfig) : base.sets;
      setSaved([...saved, { ...base, group: exercise.group || selectedGroup.label, sets: formattedSets }]);
      setToast('Đã thêm vào danh sách tập');
    }
  }

  function buildExerciseEntry(exercise) {
    const base = findBaseExercise(exercise);
    if (!base) return null;
    const config = exerciseConfigs[base.name];
    return { ...base, group: exercise?.group || base.group, sets: config ? formatExerciseSets(base, config) : base.sets };
  }

  function saveManyExercises(list) {
    const incoming = (list || []).map((item) => buildExerciseEntry(item)).filter(Boolean);
    if (!incoming.length) return 0;
    const existing = new Set(saved.map((item) => item.name));
    const fresh = incoming.filter((item) => !existing.has(item.name));
    if (!fresh.length) return 0;
    setSaved([...saved, ...fresh]);
    return fresh.length;
  }

  function startCombo(combo) {
    const list = buildComboExercises(combo, findBaseExercise).filter(Boolean);
    if (!list.length) return;
    startWorkout(list);
  }

  function saveCombo(combo) {
    const added = saveManyExercises(buildComboExercises(combo, findBaseExercise));
    setToast(added ? `Đã lưu ${added} bài từ combo “${combo.name}”` : 'Các bài trong combo đã có trong danh sách tập');
  }

  function addComboToPlan(combo, dayIndex = selectedDayIndex) {
    const list = buildComboExercises(combo, findBaseExercise)
      .map((item) => buildExerciseEntry(item))
      .filter(Boolean);
    if (!list.length) return;
    setWeekPlan((plan) => addToWeekPlan(plan, dayIndex, list.map((item) => ({ ...item }))));
    setToast(`Đã thêm combo “${combo.name}” vào ${DAY_LABELS[dayIndex]}`);
  }

  function addExerciseToPlan(exercise, dayIndex = selectedDayIndex) {
    const entry = buildExerciseEntry(exercise);
    if (!entry?.name) return;
    setWeekPlan((plan) => addToWeekPlan(plan, dayIndex, { ...entry }));
    setToast(`Đã thêm ${entry.name} vào ${DAY_LABELS[dayIndex]}`);
  }

  function addComboById(dayIndex, comboId) {
    const combo = WORKOUT_COMBOS.find((item) => item.id === comboId);
    if (combo) addComboToPlan(combo, dayIndex);
  }

  function removeExerciseFromPlan(dayIndex, name) {
    setWeekPlan((plan) => removeFromWeekPlan(plan, dayIndex, name));
  }

  function moveExerciseInPlan(fromDay, index, toDay) {
    if (fromDay === toDay) return;
    const source = weekPlan.days[fromDay] || [];
    const item = source[index];
    if (!item) return;
    setWeekPlan((plan) => {
      const next = cloneWeekPlan(plan);
      const [removed] = next.days[fromDay].splice(index, 1);
      if (!removed) return plan;
      if (!next.days[toDay].some((entry) => entry.name === removed.name)) next.days[toDay].push(removed);
      next.updatedAt = Date.now();
      return next;
    });
    setSelectedDayIndex(toDay);
    setToast(`Đã chuyển ${item.name} sang ${DAY_LABELS[toDay]}`);
  }

  function clearPlanDay(dayIndex) {
    setWeekPlan((plan) => clearWeekPlanDay(plan, dayIndex));
    setToast(`Đã xóa bài tập của ${DAY_LABELS[dayIndex]}`);
  }

  function copyPlanDay(dayIndex) {
    const target = (dayIndex + 1) % 7;
    const source = weekPlan.days[dayIndex] || [];
    if (!source.length) return;
    setWeekPlan((plan) => {
      const next = cloneWeekPlan(plan);
      next.days[target] = source.map((item) => ({ ...item }));
      next.updatedAt = Date.now();
      return next;
    });
    setSelectedDayIndex(target);
    setToast(`Đã sao chép ${DAY_LABELS[dayIndex]} sang ${DAY_LABELS[target]}`);
  }

  function applySuggestedPlan(options) {
    const suggested = buildSuggestedWeekPlan(GROUPS, options);
    setWeekPlan({
      days: suggested.days.map((day) => day.map((item) => ({ ...item }))),
      updatedAt: suggested.updatedAt,
    });
    setToast(`Đã tạo lịch gợi ý ${options.daysPerWeek} ngày tập`);
  }

  function clearWholePlan() {
    setWeekPlan(clearWeekPlan(weekPlan));
    setToast('Đã làm trống lịch tập tuần');
  }

  function startPlanDay(dayIndex) {
    const day = weekPlan.days[dayIndex] || [];
    if (!day.length) {
      setToast(`${DAY_LABELS[dayIndex]} chưa có bài tập nào`);
      return;
    }
    startWorkout(day);
  }

  function openPlannerMode(mode) {
    if (!['library', 'combo', 'week'].includes(mode)) return;
    setPlannerMode(mode);
    if (mode === 'week' && !weekPlan.days[selectedDayIndex]?.length) {
      const firstFilled = weekPlan.days.findIndex((day) => day.length > 0);
      if (firstFilled >= 0 && selectedDayIndex !== todayIndex) setSelectedDayIndex(firstFilled);
    }
  }

  function toggleMusicPlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = musicPrefs.volume;
      audio.muted = musicPrefs.muted;
      audio.play().then(() => setMusicPlaying(true)).catch(() => {
        setMusicPlaying(false);
        setToast('Trình duyệt chưa cho phép phát nhạc tự động. Hãy bấm lại nút phát.');
      });
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  }

  function startWorkoutMusicIfEnabled() {
    if (!musicPrefs.autoPlayOnWorkout) return;
    const audio = audioRef.current;
    if (audio && audio.paused) {
      audio.volume = musicPrefs.volume;
      audio.muted = musicPrefs.muted;
      audio.play().then(() => setMusicPlaying(true)).catch(() => {});
    }
  }

  function selectMusicTrack(index, forcePlay = true) {
    const targetIndex = ((index % BACKGROUND_TRACKS.length) + BACKGROUND_TRACKS.length) % BACKGROUND_TRACKS.length;
    if (targetIndex === musicPrefs.trackIndex) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        if (forcePlay || musicPlaying) {
          audio.play().then(() => setMusicPlaying(true)).catch(() => {});
        }
      }
      return;
    }
    resumePlaybackOnSrcRef.current = forcePlay || musicPlaying;
    setMusicPrefs((prev) => ({ ...prev, trackIndex: targetIndex }));
  }

  function nextMusicTrack(fromAutoEnd = false) {
    const nextIdx = getNextTrackIndex(musicPrefs.trackIndex, BACKGROUND_TRACKS.length, musicPrefs.mode);
    if (fromAutoEnd && nextIdx === musicPrefs.trackIndex) {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        audio.play().then(() => setMusicPlaying(true)).catch(() => {});
      }
      return;
    }
    selectMusicTrack(nextIdx, fromAutoEnd ? true : musicPlaying || true);
  }

  function prevMusicTrack() {
    const prevIdx = getPrevTrackIndex(musicPrefs.trackIndex, BACKGROUND_TRACKS.length);
    selectMusicTrack(prevIdx, true);
  }

  function cycleMusicMode() {
    const currentModeIdx = MUSIC_MODES.findIndex((item) => item.id === musicPrefs.mode);
    const nextMode = MUSIC_MODES[(currentModeIdx + 1) % MUSIC_MODES.length].id;
    setMusicPrefs((prev) => ({ ...prev, mode: nextMode }));
  }

  const musicController = {
    tracks: BACKGROUND_TRACKS,
    trackIndex: musicPrefs.trackIndex,
    currentTrack,
    isPlaying: musicPlaying,
    mode: musicPrefs.mode,
    volume: musicPrefs.volume,
    muted: musicPrefs.muted,
    currentTime: musicCurrentTime,
    duration: musicDuration,
    autoPlayOnWorkout: musicPrefs.autoPlayOnWorkout,
    togglePlay: toggleMusicPlay,
    nextTrack: () => nextMusicTrack(false),
    prevTrack: prevMusicTrack,
    selectTrack: (idx) => selectMusicTrack(idx, true),
    setMode: (nextMode) => setMusicPrefs((prev) => ({ ...prev, mode: nextMode })),
    cycleMode: cycleMusicMode,
    setVolume: (nextVol) => setMusicPrefs((prev) => ({ ...prev, volume: nextVol, muted: nextVol <= 0 })),
    toggleMute: () => setMusicPrefs((prev) => ({ ...prev, muted: !prev.muted })),
    seekTo: (seconds) => {
      if (audioRef.current) {
        audioRef.current.currentTime = seconds;
        setMusicCurrentTime(seconds);
      }
    },
    setAutoPlayOnWorkout: (enabled) => setMusicPrefs((prev) => ({ ...prev, autoPlayOnWorkout: enabled })),
  };

  function startWorkout(exercises = saved) {
    if (activeSession) {
      startWorkoutMusicIfEnabled();
      setShowWorkoutPlayer(true);
      setActiveNav('Tổng quan');
      return;
    }
    if (!exercises.length) {
      setActiveNav('Chọn bài tập');
      return;
    }
    startWorkoutMusicIfEnabled();
    const startedAt = Date.now();
    const sessionId = `${startedAt}`;
    const exerciseList = exercises.map((exercise) => {
      const base = findBaseExercise(exercise);
      const config = exerciseConfigs[exercise.name];
      const source = config ? base : exercise;
      return { ...exercise, sets: formatExerciseSets(source, config) };
    });
    const sessionGroups = [...new Set(exerciseList.map((exercise) => exercise.group).filter(Boolean))];
    setActiveSession({
      id: sessionId,
      startedAt,
      exercises: exerciseList,
      groups: sessionGroups,
      progress: normalizeWorkoutProgress(null, exerciseList),
    });
    setHistory((previous) => [{
      id: sessionId,
      name: sessionGroups[0] ? `Buổi tập ${sessionGroups.join(' · ')}` : 'Buổi tập cá nhân',
      status: 'in-progress',
      startedAt: new Date(startedAt).toISOString(),
      durationMinutes: 0,
      exerciseCount: exerciseList.length,
      exercises: exerciseList,
      groups: sessionGroups,
    }, ...previous]);
    setActiveNav('Tổng quan');
    setShowWorkoutPlayer(true);
  }

  const updateWorkoutProgress = useCallback((progress) => {
    setActiveSession((previous) => {
      if (!previous) return previous;
      const exercises = Array.isArray(progress?.items) && progress.items.length === previous.exercises.length
        ? previous.exercises.map((exercise, idx) => {
            const item = progress.items[idx];
            if (!item) return exercise;
            return {
              ...exercise,
              sets: formatExerciseSets(exercise, { sets: item.targetSets, count: item.targetCount }),
            };
          })
        : previous.exercises;
      return { ...previous, exercises, progress };
    });
  }, []);

  function completeWorkout() {
    if (!activeSession) return;
    const completedAt = new Date().toISOString();
    const durationMinutes = Math.max(1, Math.round((Date.now() - activeSession.startedAt) / 60000));
    setHistory((previous) => previous.map((session) => session.id === activeSession.id
      ? { ...session, status: 'completed', completedAt, durationMinutes }
      : session));
    setActiveSession(null);
    setShowWorkoutPlayer(false);
  }

  function cancelWorkout() {
    if (!activeSession) return;
    const endedAt = new Date().toISOString();
    const durationMinutes = Math.max(0, Math.round((Date.now() - activeSession.startedAt) / 60000));
    setHistory((previous) => previous.map((session) => session.id === activeSession.id
      ? { ...session, status: 'incomplete', endedAt, durationMinutes }
      : session));
    setActiveSession(null);
    setShowWorkoutPlayer(false);
  }

  function openAuth(mode = 'login') {
    setAuthMode(mode);
    setAuthChallenge(null);
    setAuthModal(true);
  }

  async function submitAuth(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const phone = String(form.get('phone') || '').trim();
    const confirmPassword = String(form.get('confirmPassword') || '');
    setAuthBusy(true);
    try {
      if (authMode === 'register') {
        const result = await apiRequest('/auth/register', {
          method: 'POST',
          body: { name, email, phone, password },
        });
        setAuthMode('login');
        setToast(result.message);
      } else if (authMode === 'login') {
        const result = await apiRequest('/auth/login', { method: 'POST', body: { email, password } });
        if (result.requiresTwoFactor) {
          setAuthChallenge(result.challengeToken);
          setAuthMode('two-factor');
        } else {
          await hydrateAccount(result.user);
          startMusicAfterLogin();
          setAuthModal(false);
          setToast('Đăng nhập thành công.');
        }
      } else if (authMode === 'verify-email') {
        const result = await apiRequest('/auth/resend-verification', { method: 'POST', body: { email } });
        setAuthMode('login');
        setToast(result.message);
      } else if (authMode === 'forgot-password') {
        const result = await apiRequest('/auth/password/forgot', { method: 'POST', body: { email } });
        setToast(result.message);
      } else if (authMode === 'reset-password') {
        if (password !== confirmPassword) throw new Error('Mật khẩu xác nhận không khớp.');
        const result = await apiRequest('/auth/password/reset', {
          method: 'POST',
          body: { token: resetToken, password },
        });
        setResetToken('');
        setAuthMode('login');
        setToast(result.message);
      } else if (authMode === 'change-password') {
        if (password !== confirmPassword) throw new Error('Mật khẩu xác nhận không khớp.');
        const result = await apiRequest('/auth/password/change', {
          method: 'POST',
          body: { currentPassword: String(form.get('currentPassword') || ''), newPassword: password },
        });
        setAuthModal(false);
        setToast(result.message);
      } else if (authMode === 'two-factor') {
        const isGoogleChallenge = authChallenge === 'google-cookie';
        const result = await apiRequest(isGoogleChallenge ? '/auth/google/2fa' : '/auth/login/2fa', {
          method: 'POST',
          body: isGoogleChallenge
            ? { code: String(form.get('code') || '') }
            : { challengeToken: authChallenge, code: String(form.get('code') || '') },
        });
        await hydrateAccount(result.user);
        startMusicAfterLogin();
        setAuthModal(false);
        setAuthChallenge(null);
        setToast('Đăng nhập thành công.');
      }
    } catch (error) {
      if (error.code === 'email_not_verified') setAuthMode('verify-email');
      setToast(error.message);
    } finally {
      setAuthBusy(false);
    }
  }

  function loginWithGoogle() {
    window.location.assign('/api/auth/google/start');
  }

  async function logout() {
    cloudUserIdRef.current = null;
    window.clearTimeout(cloudSyncTimerRef.current);
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch (error) {
      setToast(error.message);
    }
    setCurrentUser(null);
    setSaved([]);
    setHistory([]);
    setActiveSession(null);
    setSessions([]);
    setActiveNav('Tổng quan');
    setToast('Đã đăng xuất.');
  }

  async function saveProfile() {
    try {
      const { user } = await apiRequest('/auth/profile', {
        method: 'PUT',
        body: { name: currentUser.name, phone: currentUser.phone || '' },
      });
      setCurrentUser(user);
      setToast('Đã lưu thông tin cá nhân.');
    } catch (error) {
      setToast(error.message);
    }
  }

  async function startTotpSetup() {
    try {
      const result = await apiRequest('/auth/totp/setup', { method: 'POST', body: {} });
      setTotpSetup(result);
      setTotpCode('');
    } catch (error) {
      setToast(error.message);
    }
  }

  async function confirmTotpSetup(event) {
    event.preventDefault();
    try {
      const result = await apiRequest('/auth/totp/confirm', { method: 'POST', body: { code: totpCode } });
      setRecoveryCodes(result.recoveryCodes);
      setTotpSetup(null);
      setTotpCode('');
      setCurrentUser((user) => ({ ...user, twoFactorEnabled: true }));
      setToast('Đã bật xác thực hai bước. Hãy lưu mã khôi phục.');
    } catch (error) {
      setToast(error.message);
    }
  }

  async function disableTotp() {
    try {
      const result = await apiRequest('/auth/totp/disable', { method: 'POST', body: { code: totpCode } });
      setCurrentUser((user) => ({ ...user, twoFactorEnabled: false }));
      setTotpCode('');
      setToast(result.message);
    } catch (error) {
      setToast(error.message);
    }
  }

  async function revokeOtherSessions() {
    try {
      const result = await apiRequest('/auth/sessions/revoke-others', { method: 'POST', body: {} });
      const { sessions: activeSessions } = await apiRequest('/auth/sessions');
      setSessions(activeSessions);
      setToast(`${result.message} (${result.revoked})`);
    } catch (error) {
      setToast(error.message);
    }
  }

  async function revokeAllSessions() {
    try {
      await apiRequest('/auth/sessions/revoke-all', { method: 'POST', body: {} });
    } catch (error) {
      setToast(error.message);
    }
    cloudUserIdRef.current = null;
    setCurrentUser(null);
    setSaved([]);
    setHistory([]);
    setActiveSession(null);
    setSessions([]);
    setActiveNav('Tổng quan');
    setToast('Đã đăng xuất khỏi tất cả thiết bị.');
  }

  function updateProfile(field, value) {
    setCurrentUser((previous) => ({
      ...previous,
      [field]: value,
      avatar: field === 'name' ? value.trim().charAt(0).toUpperCase() || 'U' : previous.avatar,
    }));
  }

  if (showStartup || !authReady) return <div className="startup-screen" role="status" aria-live="polite">
    <div className="startup-orbit startup-orbit-one" />
    <div className="startup-orbit startup-orbit-two" />
    <div className="startup-content">
      <div className="startup-brand"><div className="brand-mark"><Dumbbell size={28} strokeWidth={2.8} /></div><span>FITBODY</span></div>
      <div className="startup-loader"><span /></div>
      <p>Đang chuẩn bị không gian tập luyện...</p>
    </div>
    </div>;

  return <>
    <a className="skip-link" href="#main-content">Bỏ qua đến nội dung chính</a>
    <div className="app-shell" data-theme={uiTheme}>
    {authReady && !currentUser && <main className="prelogin-screen">
      <div className="prelogin-glow prelogin-glow-one" />
      <div className="prelogin-glow prelogin-glow-two" />
      <header className="prelogin-header">
        <div className="prelogin-brand"><div className="brand-mark"><Dumbbell size={22} strokeWidth={2.8} /></div><span>FITBODY</span></div>
        <div className="prelogin-header-actions">
          <div className="theme-picker-wrap">
            <button
              type="button"
              className={`theme-picker-trigger ${showThemePicker ? 'active' : ''}`}
              aria-label="Đổi màu giao diện"
              aria-expanded={showThemePicker}
              onClick={() => setShowThemePicker((open) => !open)}
            >
              <Palette size={17} /><span>Màu giao diện</span>
            </button>
            {showThemePicker && <div className="theme-picker-menu" role="group" aria-label="Chọn bảng màu">
              <strong>CHỌN BẢNG MÀU</strong>
              {UI_THEMES.map((theme) => (
                <button
                  type="button"
                  key={theme.id}
                  className={uiTheme === theme.id ? 'selected' : ''}
                  onClick={() => { setUiTheme(theme.id); setShowThemePicker(false); }}
                  aria-pressed={uiTheme === theme.id}
                >
                  <span className="theme-swatch" style={{ background: `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})` }} />
                  <span>{theme.label}</span>
                  {uiTheme === theme.id && <Check size={15} />}
                </button>
              ))}
            </div>}
          </div>
          <button type="button" className="prelogin-login-small" onClick={() => openAuth('login')}>Đăng nhập</button>
        </div>
      </header>
      <div className="prelogin-content">
        <div className="prelogin-copy">
          <div className="section-kicker"><Sparkles size={14} /> CHUYỂN ĐỘNG MỖI NGÀY</div>
          <h1>Sẵn sàng thay đổi <span>từ hôm nay?</span></h1>
          <p>Hệ thống bài tập cá nhân hóa, theo dõi buổi tập và giúp bạn duy trì thói quen khỏe mạnh.</p>
          <div className="prelogin-actions">
            <button type="button" className="prelogin-primary" onClick={() => openAuth('register')}>Bắt đầu tập luyện <ArrowRight size={17} /></button>
            <button type="button" className="prelogin-secondary" onClick={() => openAuth('login')}>Tôi đã có tài khoản</button>
          </div>
          <div className="prelogin-trust"><Shield size={15} /> Tài khoản được bảo vệ · Dữ liệu đồng bộ an toàn</div>
        </div>
        <div className="prelogin-preview" aria-hidden="true">
          <div className="preview-ring preview-ring-one" />
          <div className="preview-ring preview-ring-two" />
          <div className="preview-card preview-card-top"><span><Flame size={17} /></span><div><small>Chuỗi tập luyện</small><strong>7 ngày liên tiếp</strong></div></div>
          <div className="preview-model"><Dumbbell size={74} strokeWidth={1.25} /></div>
          <div className="preview-card preview-card-bottom"><span><Activity size={17} /></span><div><small>Tiến độ hôm nay</small><strong>Hoàn thành 80%</strong></div></div>
        </div>
      </div>
    </main>}
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Dumbbell size={21} strokeWidth={2.8} /></div><span>FITBODY</span><button className="collapse-btn" aria-label="Thu gọn menu"><ArrowLeft size={16} /></button></div>
      <div className="side-caption">KHÔNG GIAN TẬP LUYỆN</div>
      <nav className="main-nav">{NAV.map(({ label, icon: Icon }) => <button key={label} onClick={() => setActiveNav(label)} className={`nav-item ${activeNav === label ? 'selected' : ''}`}><Icon size={18} /><span>{label}</span>{(label === 'Chọn bài tập' || label === 'Combo & Lịch tuần') && <ChevronRight className="nav-arrow" size={17} />}</button>)}</nav>
      <div className="sidebar-spacer" />
      <div className="weekly-card"><div className="weekly-top"><span>Tuần này</span><span className="week-dots"><i /><i /><i /><i /><i /><i /><i /></span></div><div className="weekly-number">{weeklyStats.sessionsThisWeek}<span> / {WEEKLY_GOAL} buổi tập</span></div><div className="weekly-track"><span style={{ width: `${Math.min((weeklyStats.sessionsThisWeek / WEEKLY_GOAL) * 100, 100)}%` }} /></div><div className="weekly-note"><Flame size={13} /> {weeklyStats.sessionsThisWeek >= WEEKLY_GOAL ? 'Đã đạt mục tiêu tuần!' : `Còn ${WEEKLY_GOAL - weeklyStats.sessionsThisWeek} buổi để đạt mục tiêu`}</div></div>
      <button className="profile" onClick={() => currentUser ? setActiveNav('Cài đặt') : openAuth()}><div className="avatar">{currentUser ? currentUser.avatar : 'B'}</div><div><strong>{currentUser ? currentUser.name : 'Buổi tập của bạn'}</strong><small>{currentUser ? currentUser.email : 'Chế độ cá nhân'}</small></div><ChevronDown size={16} /></button>
      <button className="settings-link" onClick={() => currentUser ? setActiveNav('Cài đặt') : openAuth()}><Settings size={16} /> Cài đặt</button>
    </aside>

    <main className="main-area" id="main-content" tabIndex="-1">
      <header className="topbar">
        <div className="breadcrumbs">FITBODY <ChevronRight size={14} /> <span>{activeNav}</span></div>
        <div className="top-actions">
          <TopbarMusicWidget music={musicController} />
          <div className="today-pill"><span className="live-dot" /> HÔM NAY <strong>{new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit' }).format(new Date())}</strong></div>
          <div className="theme-picker-wrap">
            <button
              type="button"
              className={`theme-picker-trigger ${showThemePicker ? 'active' : ''}`}
              aria-label="Đổi màu giao diện"
              aria-expanded={showThemePicker}
              onClick={() => setShowThemePicker((open) => !open)}
            >
              <Palette size={17} /><span>Màu giao diện</span>
            </button>
            {showThemePicker && <div className="theme-picker-menu" role="group" aria-label="Chọn bảng màu">
              <strong>CHỌN BẢNG MÀU</strong>
              {UI_THEMES.map((theme) => (
                <button
                  type="button"
                  key={theme.id}
                  className={uiTheme === theme.id ? 'selected' : ''}
                  onClick={() => { setUiTheme(theme.id); setShowThemePicker(false); }}
                  aria-pressed={uiTheme === theme.id}
                >
                  <span className="theme-swatch" style={{ background: `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})` }} />
                  <span>{theme.label}</span>
                  {uiTheme === theme.id && <Check size={15} />}
                </button>
              ))}
            </div>}
          </div>
          <button className="icon-button" aria-label="Thông báo"><Bell size={18} /><i /></button>
          <button className="top-avatar" onClick={() => currentUser ? setActiveNav('Cài đặt') : openAuth()} aria-label={currentUser ? 'Mở cài đặt tài khoản' : 'Đăng nhập'}>{currentUser ? currentUser.avatar : 'B'}</button>
        </div>
      </header>
      <div className="page-content">
        {activeNav === 'Tổng quan' ? <Dashboard
          saved={saved}
          stats={weeklyStats}
          activeSession={activeSession}
          weekPlan={weekPlan}
          todayIndex={todayIndex}
          onStartWorkout={startWorkout}
          onResumeWorkout={() => { startWorkoutMusicIfEnabled(); setShowWorkoutPlayer(true); }}
          onCancelWorkout={cancelWorkout}
          onChooseExercises={() => setActiveNav('Chọn bài tập')}
          onOpenPlanner={(mode) => { setActiveNav('Chọn bài tập'); openPlannerMode(mode); }}
          onStartPlanDay={startPlanDay}
        /> : activeNav === 'Lịch sử tập' ? <WorkoutHistory
          history={history}
          activeSession={activeSession}
          groups={GROUPS.map((group) => group.label)}
          onReplay={startWorkout}
          onContinue={() => setActiveNav('Tổng quan')}
          onChooseExercises={() => setActiveNav('Chọn bài tập')}
        /> : activeNav === 'Cài đặt' && currentUser ? <section className="settings-page">
          <div className="settings-heading">
            <div><div className="section-kicker">CÀI ĐẶT</div><h1>Tài khoản &amp; Bảo mật</h1><p>Quản lý thông tin cá nhân, quyền truy cập và gói dịch vụ.</p></div>
            <button className="settings-back" onClick={() => setActiveNav('Tổng quan')}><ArrowLeft size={15} /> Quay lại</button>
          </div>
          <div className="settings-layout">
            <aside className="settings-nav">
              <button className="active"><User size={16} /> Thông tin cá nhân</button>
              <button><Shield size={16} /> Bảo mật đăng nhập</button>
              <button><Dumbbell size={16} /> Gói dịch vụ</button>
            </aside>
            <div className="settings-content">
              <section className="settings-card">
                <div className="settings-card-heading"><div><span className="settings-card-icon"><User size={18} /></span><div><h2>Thông tin cá nhân</h2><p>Cập nhật hồ sơ hiển thị của bạn</p></div></div></div>
                <div className="profile-editor">
                  <div className="profile-photo"><div className="profile-photo-avatar">{currentUser.avatar}</div><button onClick={() => setToast('Tính năng tải ảnh sẽ được bổ sung')}><Plus size={14} /> Đổi ảnh</button></div>
                  <div className="profile-fields">
                    <label><span>Tên hiển thị</span><div className="settings-input"><User size={15} /><input value={currentUser.name || ''} onChange={(event) => updateProfile('name', event.target.value)} /></div></label>
                    <label><span>Email {currentUser.emailVerified ? '· Đã xác minh' : '· Chưa xác minh'}</span><div className="settings-input"><Mail size={15} /><input value={currentUser.email || ''} readOnly /></div></label>
                    <label><span>Số điện thoại</span><div className="settings-input"><Phone size={15} /><input value={currentUser.phone || ''} onChange={(event) => updateProfile('phone', event.target.value)} placeholder="Chưa cập nhật" /></div></label>
                  </div>
                </div>
                <div className="settings-card-actions"><button className="primary-settings-button" onClick={saveProfile}>Lưu thay đổi</button></div>
              </section>

              <section className="settings-card">
                <div className="settings-card-heading"><div><span className="settings-card-icon"><Shield size={18} /></span><div><h2>Bảo mật đăng nhập</h2><p>Mật khẩu, xác thực và thiết bị truy cập</p></div></div></div>
                <div className="security-list">
                  {currentUser.providers.includes('Email') && <button className="security-row" onClick={() => openAuth('change-password')}><span className="security-row-icon"><Lock size={17} /></span><span><strong>Đổi mật khẩu</strong><small>Mật khẩu được băm Argon2id trên máy chủ</small></span><ChevronRight size={16} /></button>}
                  <div className="security-row">
                    <span className="security-row-icon"><Shield size={17} /></span>
                    <span><strong>Xác thực 2 yếu tố (2FA)</strong><small>{currentUser.twoFactorEnabled ? 'Đang bật bằng ứng dụng Authenticator' : 'Bảo vệ bằng mã TOTP và mã khôi phục'}</small></span>
                    {!currentUser.twoFactorEnabled && <button className="security-action-button" onClick={startTotpSetup}>Thiết lập</button>}
                  </div>
                  {totpSetup && <div className="totp-setup">
                    <img src={totpSetup.qrCode} alt="QR code thiết lập ứng dụng Authenticator" />
                    <p>Quét mã bằng ứng dụng Authenticator. Nếu không quét được, nhập khóa: <code>{totpSetup.secret}</code></p>
                    <form onSubmit={confirmTotpSetup}>
                      <label><span>Mã 6 số trong ứng dụng</span><input value={totpCode} onChange={(event) => setTotpCode(event.target.value)} inputMode="numeric" autoComplete="one-time-code" maxLength={6} required /></label>
                      <button className="primary-settings-button" type="submit">Xác nhận và bật 2FA</button>
                    </form>
                  </div>}
                  {currentUser.twoFactorEnabled && <div className="totp-disable">
                    <label><span>Mã Authenticator để tắt 2FA</span><input value={totpCode} onChange={(event) => setTotpCode(event.target.value)} inputMode="numeric" autoComplete="one-time-code" maxLength={6} /></label>
                    <button className="security-action-button" onClick={disableTotp}>Tắt 2FA</button>
                  </div>}
                  {recoveryCodes.length > 0 && <div className="recovery-codes">
                    <strong>Mã khôi phục một lần — hãy lưu tại nơi an toàn</strong>
                    <div>{recoveryCodes.map((code) => <code key={code}>{code}</code>)}</div>
                    <button className="security-action-button" onClick={() => setRecoveryCodes([])}>Đã lưu mã khôi phục</button>
                  </div>}
                </div>
                <div className="linked-section">
                  <h3>Đăng nhập liên kết</h3>
                  <div className="linked-grid"><div className="linked-account"><span className="social-mark google">G</span><span><strong>Google</strong><small>{currentUser.providers.includes('Google') ? 'Đã liên kết' : 'Chưa liên kết'}</small></span></div></div>
                </div>
                <div className="linked-section">
                  <h3>Phiên đăng nhập &amp; thiết bị</h3>
                  <div className="session-list">
                    {sessions.map((session) => <div className="session-item" key={session.id}>
                      <Monitor size={17} />
                      <span><strong>{session.userAgent || 'Thiết bị không xác định'} {session.current && '· Phiên hiện tại'}</strong><small>Hoạt động gần nhất: {new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(session.lastSeenAt))}</small></span>
                      {!session.current && <button className="security-action-button" onClick={async () => {
                        try {
                          await apiRequest(`/auth/sessions/${session.id}`, { method: 'DELETE' });
                          setSessions((previous) => previous.filter((item) => item.id !== session.id));
                        } catch (error) {
                          setToast(error.message);
                        }
                      }}>Đăng xuất</button>}
                    </div>)}
                    {!sessions.length && <small className="session-empty">Chưa tải được thông tin phiên đăng nhập.</small>}
                  </div>
                  <div className="settings-card-actions">
                    <button className="security-action-button" onClick={revokeOtherSessions}>Đăng xuất thiết bị khác</button>
                    <button className="security-action-button danger" onClick={revokeAllSessions}>Đăng xuất tất cả thiết bị</button>
                  </div>
                </div>
              </section>

              <section className="settings-card">
                <div className="settings-card-heading"><div><span className="settings-card-icon subscription-icon"><Smartphone size={18} /></span><div><h2>Gói dịch vụ &amp; Thanh toán</h2><p>Quản lý đăng ký và giao dịch</p></div></div><span className="plan-badge">Miễn phí</span></div>
                <div className="subscription-row"><div><strong>FITBODY Basic</strong><p>Truy cập đầy đủ bài tập và theo dõi tiến độ</p></div><button className="upgrade-button" onClick={() => setToast('Tính năng nâng cấp gói đang được chuẩn bị')}>Nâng cấp gói</button></div>
                <div className="payment-grid"><button onClick={() => setToast('Chưa có phương thức thanh toán')}><CreditCard size={17} /><span><strong>Phương thức thanh toán</strong><small>Chưa thêm thẻ</small></span><ChevronRight size={15} /></button><button onClick={() => setToast('Chưa có giao dịch')}><Clock3 size={17} /><span><strong>Lịch sử giao dịch</strong><small>0 giao dịch</small></span><ChevronRight size={15} /></button></div>
              </section>

              <button className="logout-button" onClick={logout}><LogOut size={16} /> Đăng xuất khỏi tài khoản</button>
            </div>
          </div>
        </section> : <>
        <section className="welcome-row welcome-planner">
          <div>
            <div className="eyebrow"><Sparkles size={14} /> KHỞI ĐẦU BUỔI TẬP</div>
            <h1>Chọn bài tập <span>theo cách của bạn</span></h1>
            <p>Thư viện bài tập, combo dựng sẵn và lịch tập tuần — tất cả liên thông trong cùng một nơi.</p>
          </div>
          <div className="streak-badge planner-today-badge">
            <div className="streak-icon"><Flame size={20} fill="currentColor" /></div>
            <div><strong>{DAY_FULL_LABELS[todayIndex]} · {DAY_LABELS[todayIndex]}</strong><small>{weekPlan.days[todayIndex]?.length ? `Hôm nay có ${weekPlan.days[todayIndex].length} bài chờ bạn` : 'Hôm nay chưa có bài trong lịch tuần'}</small></div>
          </div>
        </section>

        <div className="planner-topbar">
          <div className="planner-mode-tabs" role="tablist" aria-label="Chế độ chọn bài tập">
            {[
              { id: 'library', label: 'Thư viện bài tập', detail: `${totalExercisesCount} bài`, icon: Dumbbell },
              { id: 'combo', label: 'Combo bài tập', detail: `${WORKOUT_COMBOS.length} combo`, icon: Layers },
              { id: 'week', label: 'Lịch tập tuần', detail: `${weekPlan.days.filter((day) => day.length).length}/7 ngày`, icon: CalendarDays },
            ].map(({ id, label, detail, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={plannerMode === id}
                className={`planner-mode-tab ${plannerMode === id ? 'active' : ''}`}
                onClick={() => openPlannerMode(id)}
              >
                <span className="planner-mode-icon"><Icon size={17} /></span>
                <span className="planner-mode-copy"><strong>{label}</strong><small>{detail}</small></span>
              </button>
            ))}
          </div>
          <div className="planner-day-target">
            <span>Ngày đích</span>
            <div className="planner-day-chips" role="group" aria-label="Chọn ngày đích để thêm bài tập">
              {DAY_LABELS.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  className={`planner-day-chip ${selectedDayIndex === index ? 'active' : ''} ${todayIndex === index ? 'is-today' : ''}`}
                  onClick={() => setSelectedDayIndex(index)}
                  title={`Chọn ${DAY_FULL_LABELS[index]} làm ngày nhận bài`}
                >{label}</button>
              ))}
            </div>
          </div>
        </div>

        <div className={`planner-stage mode-${plannerMode}`}>
          <ErrorBoundary>
          {plannerMode === 'library' && (
            <ExerciseLibraryPanel
              groups={GROUPS}
              selectedGroup={selectedGroup}
              onSelectGroup={setSelectedId}
              exercises={exercises}
              totalCount={totalExercisesCount}
              query={query}
              onQueryChange={setQuery}
              filter={filter}
              onFilterChange={setFilter}
              saved={saved}
              exerciseConfigs={exerciseConfigs}
              onToggleSave={toggleSave}
              onOpenExercise={setSelectedExercise}
              onAddToPlan={(exercise) => addExerciseToPlan(exercise, selectedDayIndex)}
              activeDayIndex={selectedDayIndex}
            />
          )}
          {plannerMode === 'combo' && (
            <ComboPanel
              combos={WORKOUT_COMBOS}
              groups={GROUPS}
              findExercise={findBaseExercise}
              getConfig={(name) => exerciseConfigs[name]}
              onStartCombo={startCombo}
              onSaveCombo={saveCombo}
              onAddComboToPlan={(combo) => addComboToPlan(combo, selectedDayIndex)}
              onOpenExercise={setSelectedExercise}
              activeDayIndex={selectedDayIndex}
            />
          )}
          {plannerMode === 'week' && (
            <WeekPlannerPanel
              weekPlan={weekPlan}
              groups={GROUPS}
              saved={saved}
              findExercise={findBaseExercise}
              getConfig={(name) => exerciseConfigs[name]}
              activeDayIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
              onAddExercise={(dayIndex, exercise) => addExerciseToPlan(exercise, dayIndex)}
              onAddCombo={addComboById}
              onRemoveExercise={removeExerciseFromPlan}
              onMoveExercise={moveExerciseInPlan}
              onClearDay={clearPlanDay}
              onCopyDay={copyPlanDay}
              onApplySuggested={applySuggestedPlan}
              onClearPlan={clearWholePlan}
              onStartDay={startPlanDay}
              onOpenExercise={setSelectedExercise}
            />
          )}
          </ErrorBoundary>
        </div>

        <section className="planner-dock">
          <div className="saved-panel panel">
            <div className="saved-title">
              <div className="saved-icon"><Dumbbell size={16} /></div>
              <div><h3>Danh sách tập của bạn</h3><p>Chạm vào bài tập để chỉnh số hiệp &amp; số lần</p></div>
              <span className="saved-count">{saved.length}</span>
            </div>
            {saved.length ? <div className="saved-chips">
              {saved.map((item) => {
                const plan = getExercisePlan(findBaseExercise(item), exerciseConfigs[item.name]);
                return <span className="saved-chip" key={item.name}>
                  <button type="button" className="saved-chip-edit" onClick={() => setSelectedExercise(findBaseExercise(item))} title="Chỉnh số hiệp & số lần">
                    <strong>{item.name}</strong>
                    <em>{plan.sets}×{plan.count} {plan.unit}</em>
                  </button>
                  <button type="button" className="saved-chip-plan" onClick={() => addExerciseToPlan(item, selectedDayIndex)} title={`Thêm vào ${DAY_LABELS[selectedDayIndex]}`} aria-label={`Thêm ${item.name} vào lịch ${DAY_LABELS[selectedDayIndex]}`}><CalendarDays size={13} /></button>
                  <button type="button" className="saved-chip-remove" onClick={() => toggleSave(item)} aria-label={`Xóa ${item.name}`}><X size={12} /></button>
                </span>;
              })}
            </div> : <div className="saved-empty">Nhấn <span className="plus-inline"><Plus size={12} /></span> ở bài tập gợi ý hoặc lưu một combo để bắt đầu danh sách.</div>}
          </div>
          <div className="session-card">
            <div className="session-symbol"><Timer size={19} /></div>
            <div className="session-copy">
              <strong>{activeSession ? 'Buổi tập đang diễn ra' : 'Sẵn sàng bắt đầu?'}</strong>
              <span>{activeSession ? `${activeSession.exercises.length} bài tập đang thực hiện` : saved.length ? `${saved.length} bài · ${saved.reduce((sum, item) => sum + getExercisePlan(findBaseExercise(item), exerciseConfigs[item.name]).sets, 0)} hiệp tổng cộng` : 'Chọn bài tập, combo hoặc tạo lịch tuần để bắt đầu'}</span>
            </div>
            <button onClick={() => { if (activeSession) { startWorkoutMusicIfEnabled(); setShowWorkoutPlayer(true); } else if (saved.length) { startWorkout(saved); } else { openPlannerMode('combo'); setToast('Hãy chọn một combo hoặc thêm bài tập trước nhé'); } }}>{activeSession ? 'Tiếp tục' : saved.length ? 'Bắt đầu tập' : 'Chọn combo'} <ArrowRight size={15} /></button>
          </div>
        </section>
        <footer className="page-footer"><span>FITBODY <span className="footer-separator">·</span> Tập luyện theo cách của bạn</span><span><span className="footer-dot" /> Lưu tự động trên thiết bị và tài khoản</span></footer>
        </>}
      </div>
    </main>
    {authModal && <div className="exercise-modal-backdrop auth-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthModal(false); }}>
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
        <button className="exercise-modal-close" onClick={() => setAuthModal(false)} aria-label="Đóng cửa sổ"><X size={19} /></button>
        <div className="auth-brand"><div className="brand-mark"><Dumbbell size={19} strokeWidth={2.8} /></div><span>FITBODY</span></div>
        <div className="auth-heading">
          <div className="section-kicker">{authMode === 'change-password' ? 'BẢO MẬT TÀI KHOẢN' : authMode === 'register' ? 'TẠO TÀI KHOẢN AN TOÀN' : 'ĐĂNG NHẬP AN TOÀN'}</div>
          <h2 id="auth-modal-title">{({
            login: 'Đăng nhập tài khoản',
            register: 'Tạo tài khoản mới',
            'change-password': 'Đổi mật khẩu',
            'forgot-password': 'Quên mật khẩu?',
            'reset-password': 'Đặt mật khẩu mới',
            'verify-email': 'Xác minh email',
            'two-factor': 'Xác thực hai bước',
          })[authMode]}</h2>
          <p>{({
            login: 'Tiếp tục hành trình rèn luyện của bạn.',
            register: 'Mật khẩu được bảo vệ bằng Argon2id. Xác minh email để kích hoạt tài khoản.',
            'change-password': 'Nhập mật khẩu hiện tại và mật khẩu mới (tối thiểu 12 ký tự).',
            'forgot-password': 'Nhập email của bạn. Nếu tài khoản tồn tại, chúng tôi sẽ gửi liên kết đặt lại.',
            'reset-password': 'Liên kết đặt lại chỉ dùng một lần và có thời hạn.',
            'verify-email': 'Nhập email đã đăng ký để gửi lại hướng dẫn xác minh.',
            'two-factor': 'Nhập mã 6 số từ ứng dụng Authenticator hoặc một mã khôi phục.',
          })[authMode]}</p>
        </div>
        {authMode === 'login' && <button className="google-button" type="button" onClick={loginWithGoogle}><span className="google-g">G</span> Tiếp tục với Google</button>}
        {authMode === 'login' && <div className="auth-divider"><span />HOẶC<span /></div>}
        <form className="auth-form" onSubmit={submitAuth}>
          {authMode === 'register' && <label><span>Họ và tên</span><div className="auth-input"><User size={16} /><input name="name" type="text" autoComplete="name" minLength={1} maxLength={100} required /></div></label>}
          {['login', 'register', 'forgot-password', 'verify-email'].includes(authMode) && <label><span>Email</span><div className="auth-input"><Mail size={16} /><input name="email" type="email" autoComplete="email" placeholder="ban@example.com" required /></div></label>}
          {authMode === 'register' && <label><span>Số điện thoại <small>(không bắt buộc)</small></span><div className="auth-input"><Phone size={16} /><input name="phone" type="tel" autoComplete="tel" maxLength={32} placeholder="0901 234 567" /></div></label>}
          {authMode === 'change-password' && <label><span>Mật khẩu hiện tại</span><div className="auth-input"><Lock size={16} /><input name="currentPassword" type="password" autoComplete="current-password" required /></div></label>}
          {['login', 'register', 'reset-password', 'change-password'].includes(authMode) && <label><span>{authMode === 'change-password' || authMode === 'reset-password' ? 'Mật khẩu mới' : 'Mật khẩu'}</span><div className="auth-input"><Lock size={16} /><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} minLength={authMode === 'login' ? 1 : 12} maxLength={128} placeholder={authMode === 'login' ? 'Nhập mật khẩu' : 'Tối thiểu 12 ký tự'} required /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>}
          {['reset-password', 'change-password'].includes(authMode) && <label><span>Xác nhận mật khẩu mới</span><div className="auth-input"><Lock size={16} /><input name="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" minLength={12} maxLength={128} required /></div></label>}
          {authMode === 'two-factor' && <label><span>Mã xác thực</span><div className="auth-input"><Shield size={16} /><input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={32} required /></div></label>}
          {authMode === 'login' && <div className="auth-options"><span>Phiên đăng nhập được bảo vệ</span><button type="button" onClick={() => setAuthMode('forgot-password')}>Quên mật khẩu?</button></div>}
          <button className="auth-submit" type="submit" disabled={authBusy}>
            {authBusy ? 'Đang xử lý…' : ({
              login: 'Đăng nhập',
              register: 'Gửi email xác minh',
              'change-password': 'Cập nhật mật khẩu',
              'forgot-password': 'Gửi liên kết đặt lại',
              'reset-password': 'Lưu mật khẩu mới',
              'verify-email': 'Gửi lại email xác minh',
              'two-factor': 'Xác nhận mã',
            })[authMode]} <ArrowRight size={16} />
          </button>
        </form>
        {['login', 'register'].includes(authMode)
          ? <div className="auth-switch">{authMode === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'} <button type="button" onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>{authMode === 'login' ? 'Đăng ký ngay' : 'Đăng nhập'}</button></div>
          : <div className="auth-switch"><button type="button" onClick={() => { setAuthMode('login'); setAuthChallenge(null); }}>Quay lại đăng nhập</button></div>}
      </section>
    </div>}
    {selectedExercise && (() => {
      const baseExercise = findBaseExercise(selectedExercise);
      const activeConfig = exerciseConfigs[selectedExercise.name];
      const currentPlan = getExercisePlan(baseExercise, activeConfig);
      const presets = getRepPresets(currentPlan);
      const isSavedExercise = saved.some((item) => item.name === selectedExercise.name);
      return <div className="exercise-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedExercise(null); }}>
        <section className="exercise-modal" role="dialog" aria-modal="true" aria-labelledby="exercise-modal-title">
          <button className="exercise-modal-close" onClick={() => setSelectedExercise(null)} aria-label="Đóng chi tiết bài tập"><X size={19} /></button>
          <div className="section-kicker">CHI TIẾT BÀI TẬP · {(selectedExercise.group || baseExercise.group || 'BÀI TẬP').toUpperCase()}</div>
          <h2 id="exercise-modal-title">{selectedExercise.name}</h2>
          <div className="exercise-modal-meta"><span><Dumbbell size={14} />{formatExerciseSets(baseExercise, activeConfig)}</span><span><Clock3 size={14} />{selectedExercise.time}</span><span>{selectedExercise.level}</span></div>
          <div className="exercise-modal-section"><h3>Mô tả bài tập</h3><p>{selectedExercise.description || EXERCISE_DESCRIPTIONS[selectedExercise.name]}</p></div>
          <div className="exercise-modal-section"><h3>Nhóm cơ tác động</h3><div className="muscle-tags">{selectedExercise.detail.split(' · ').map((muscle) => <span key={muscle}>{muscle}</span>)}</div></div>
          <div className="exercise-modal-section"><h3>Dụng cụ</h3><p>{selectedExercise.equipment}</p></div>
          <div className="exercise-modal-section exercise-config-section">
            <div className="exercise-config-header">
              <h3><SlidersHorizontal size={15} /> Chọn số rep &amp; số hiệp</h3>
              {activeConfig && <button type="button" className="exercise-config-reset" onClick={() => resetExerciseConfig(selectedExercise)}><RotateCcw size={12} /> Mặc định</button>}
            </div>
            <div className="exercise-config-grid">
              <div className="exercise-stepper-card">
                <span className="exercise-stepper-label">Số hiệp</span>
                <div className="exercise-stepper-controls">
                  <button type="button" onClick={() => updateExerciseConfig(selectedExercise, { sets: Math.max(1, currentPlan.sets - 1) })} aria-label="Giảm số hiệp"><Minus size={14} /></button>
                  <input type="number" min="1" max="20" value={currentPlan.sets} onChange={(event) => updateExerciseConfig(selectedExercise, { sets: Math.max(1, Number(event.target.value) || 1) })} aria-label="Số hiệp" />
                  <button type="button" onClick={() => updateExerciseConfig(selectedExercise, { sets: Math.min(20, currentPlan.sets + 1) })} aria-label="Tăng số hiệp"><Plus size={14} /></button>
                </div>
                <small>hiệp</small>
              </div>
              <div className="exercise-stepper-card">
                <span className="exercise-stepper-label">{currentPlan.isHold ? 'Thời gian giữ' : 'Số lần mỗi hiệp'}</span>
                <div className="exercise-stepper-controls">
                  <button type="button" onClick={() => updateExerciseConfig(selectedExercise, { count: Math.max(1, currentPlan.count - 1) })} aria-label="Giảm số lần"><Minus size={14} /></button>
                  <input type="number" min="1" max="300" value={currentPlan.count} onChange={(event) => updateExerciseConfig(selectedExercise, { count: Math.max(1, Number(event.target.value) || 1) })} aria-label="Số lần mỗi hiệp" />
                  <button type="button" onClick={() => updateExerciseConfig(selectedExercise, { count: Math.min(300, currentPlan.count + 1) })} aria-label="Tăng số lần"><Plus size={14} /></button>
                </div>
                <small>{currentPlan.unit}{currentPlan.perSide ? ' / bên' : ''}</small>
              </div>
            </div>
            <div className="exercise-preset-row">
              <span>Chọn nhanh:</span>
              {presets.map((preset) => (
                <button key={preset} type="button" className={currentPlan.count === preset ? 'active' : ''} onClick={() => updateExerciseConfig(selectedExercise, { count: preset })}>
                  {preset} {currentPlan.unit}
                </button>
              ))}
            </div>
          </div>
          <div className="exercise-modal-section video-guides"><h3><Youtube size={17} /> Video hướng dẫn trên YouTube</h3><div className="video-guide-links">
            {[{ label: 'Hướng dẫn tiếng Việt', query: `${selectedExercise.name} hướng dẫn tập đúng kỹ thuật` }, { label: 'Video hướng dẫn kỹ thuật', query: `${selectedExercise.name} exercise tutorial proper form` }].map(({ label, query: videoQuery }) => <a key={label} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(videoQuery)}`} target="_blank" rel="noreferrer"><span className="video-play">▶</span><span>{label}<small>Mở kết quả video trên YouTube</small></span><ExternalLink size={15} /></a>)}
          </div></div>
          <div className="exercise-modal-actions">
            <button className="modal-save-button" onClick={() => toggleSave(selectedExercise)}>{isSavedExercise ? <Check size={16} /> : <Plus size={16} />}{isSavedExercise ? 'Đã thêm vào danh sách tập' : 'Thêm vào danh sách tập'}</button>
            <button className="modal-save-button modal-plan-button" onClick={() => addExerciseToPlan(selectedExercise, selectedDayIndex)}><CalendarDays size={16} />Thêm vào lịch {DAY_LABELS[selectedDayIndex]}</button>
          </div>
        </section>
      </div>;
    })()}
    {showWorkoutPlayer && activeSession && <WorkoutPlayer
      session={activeSession}
      music={musicController}
      onProgress={updateWorkoutProgress}
      onComplete={completeWorkout}
      onCancel={cancelWorkout}
      onMinimize={() => setShowWorkoutPlayer(false)}
    />}
    <audio
      ref={audioRef}
      src={currentTrack.src}
      preload="metadata"
      onPlay={() => setMusicPlaying(true)}
      onPause={() => setMusicPlaying(false)}
      onLoadedMetadata={(event) => setMusicDuration(event.currentTarget.duration || 0)}
      onTimeUpdate={(event) => setMusicCurrentTime(event.currentTarget.currentTime || 0)}
      onEnded={() => nextMusicTrack(true)}
    />
    {toast && <div className="toast" role="status" aria-live="polite"><Check size={16} />{toast}</div>}
    </div>
  </>;
}

export default App;
