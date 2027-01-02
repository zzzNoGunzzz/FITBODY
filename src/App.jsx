import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Activity, ArrowDown, ArrowLeft, ArrowRight, BarChart3, CalendarDays, Check, ChevronDown, ChevronRight, Clock3, CreditCard, Dumbbell, ExternalLink, Eye, EyeOff, Flame, Globe, Home, Lock, LogOut, Mail, Minus, Monitor, Palette, Phone, Play, Plus, RotateCcw, Search, Settings, Shield, SlidersHorizontal, Smartphone, Sparkles, Target, Timer, Trophy, User, X, Youtube } from 'lucide-react';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor, registerPlugin } from '@capacitor/core';
import fitBodyBrandMark from './assets/images/fitbody_logo_transparent.png';
const FitWorldHub = lazy(() => import('./fitworld/FitWorldHub.jsx'));
import { apiRequest } from './api.js';
import { loadFirebaseUserProfile } from './firebaseAccount.js';
import { loadFirebaseAccountData, saveFirebaseAccountData } from './firebaseAccountData.js';
import { changeFirebasePassword, getFirebaseUserProviders, loginWithEmail, loginWithGoogleProvider, auth, refreshFirebaseUser, registerWithEmail, resendVerificationEmail, saveFirebaseProfile, sendPasswordReset, signOutFirebase, subscribeToFirebaseAuth } from './firebaseAuth.js';
import { firebaseConfigured } from './firebase.js';
import { getFirebaseAuthMessage } from './firebaseErrors.js';
import Dashboard from './Dashboard.jsx';
import { getMembershipThemeId, getMembershipTokens } from './membershipTheme.js';
import { getProgression } from './progression.js';
const AchievementsPage = lazy(() => import('./Achievements.jsx'));
const MembershipCards = lazy(() => import('./MembershipCards.jsx'));
const ExerciseLibraryPanel = lazy(() => import('./ExerciseLibrary.jsx').then((module) => ({ default: module.ExerciseLibraryPanel })));
import ErrorBoundary from './ErrorBoundary.jsx';
const WorkoutHistory = lazy(() => import('./WorkoutHistory.jsx'));
const WorkoutPlayer = lazy(() => import('./WorkoutPlayer.jsx'));
import { TopbarMusicWidget } from './MusicPlayerBar.jsx';
import { useGlobalMusic } from './MusicProvider.jsx';
import { getExerciseAiSupport } from './exerciseSessions.js';
import { formatExerciseSets, getExercisePlan, getRepPresets, normalizeWorkoutProgress } from './workoutLogic.js';
import { DAY_LABELS, DAY_FULL_LABELS, WORKOUT_COMBOS, addToWeekPlan, buildComboExercises, buildSuggestedWeekPlan, clearWeekPlan, clearWeekPlanDay, cloneWeekPlan, getTodayDayIndex, normalizeWeekPlan, removeFromWeekPlan } from './plannerLogic.js';

const FitBodyMobileUI = registerPlugin("FitBodyMobileUI");
const IS_STANDALONE_FIREBASE_APP = Capacitor.isNativePlatform();
const IS_ANDROID_APP = Capacitor.getPlatform() === 'android';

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

const YOGA_GROUP = {
  id: 'yoga', label: 'Yoga', en: 'YOGA', icon: '🧘', exercises: [
    { name: 'Mèo-bò thư giãn', detail: 'Cột sống · Vai · Hơi thở', level: 'Dễ', sets: '3 hiệp × 8 lần', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Bắt đầu ở tư thế bốn điểm. Hít vào, mở ngực và hạ bụng nhẹ; thở ra, đẩy sàn và cuộn lưng. Di chuyển chậm theo nhịp thở.' },
    { name: 'Tư thế em bé', detail: 'Lưng · Hông · Thư giãn', level: 'Dễ', sets: '3 hiệp × 30 giây', equipment: 'Thảm tập (tùy chọn)', time: '4 phút', description: 'Quỳ gối, từ từ đưa hông về gót chân và vươn tay về trước trong tầm thoải mái. Thở đều, dùng gối đỡ nếu cần.' },
    { name: 'Chó úp mặt', detail: 'Vai · Lưng · Đùi sau', level: 'Cơ bản', sets: '3 hiệp × 20 giây', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Chống tay và chân, nâng hông lên thành chữ V ngược. Chùng gối nhẹ nếu cần, giữ lưng dài và phân bố lực đều hai tay.' },
    { name: 'Chiến binh I', detail: 'Chân · Hông · Thăng bằng', level: 'Cơ bản', sets: '3 hiệp × 20 giây mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Bước một chân ra sau, xoay bàn chân sau chếch ra ngoài và gập gối trước trong tầm thoải mái. Nâng tay, giữ thân người cao rồi đổi bên.' },
    { name: 'Chiến binh II', detail: 'Chân · Hông · Vai', level: 'Cơ bản', sets: '3 hiệp × 20 giây mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Đứng rộng, xoay một bàn chân ra ngoài và gập gối cùng hướng mũi chân. Dang tay ngang vai, nhìn qua tay trước rồi đổi bên.' },
    { name: 'Tư thế cái cây', detail: 'Thăng bằng · Chân · Core', level: 'Cơ bản', sets: '3 hiệp × 20 giây mỗi bên', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đứng vững trên một chân, đặt lòng bàn chân kia ở cổ chân hoặc bắp chân. Chọn một điểm nhìn cố định, dùng tường hỗ trợ nếu cần.' },
    { name: 'Chùng thấp mở hông', detail: 'Hông · Đùi · Cổ chân', level: 'Dễ', sets: '3 hiệp × 20 giây mỗi bên', equipment: 'Thảm tập (tùy chọn)', time: '5 phút', description: 'Bước một chân lên trước từ tư thế quỳ thấp. Giữ gối trước ổn định, nâng ngực và dịch hông nhẹ về trước trong tầm thoải mái.' },
    { name: 'Thư giãn nằm ngửa', detail: 'Hơi thở · Toàn thân', level: 'Dễ', sets: '1 hiệp × 120 giây', equipment: 'Thảm tập (tùy chọn)', time: '2 phút', description: 'Nằm ngửa thoải mái, thả lỏng tay và chân. Hít thở tự nhiên, thả lỏng từng vùng cơ thể và dừng nếu thấy khó chịu.' },
  ],
};

const CARDIO_GROUP = {
  id: 'cardio', label: 'Cardio', en: 'CARDIO', icon: '❤️', exercises: [
    { name: 'Đi bộ nâng gối tại chỗ', detail: 'Tim mạch · Đùi · Core', level: 'Dễ', sets: '3 hiệp × 40 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đi tại chỗ, nâng gối luân phiên trong tầm thoải mái và đánh tay nhẹ. Bắt đầu chậm, giữ khoảng trống xung quanh.' },
    { name: 'Bật tách chân tay', detail: 'Tim mạch · Toàn thân', level: 'Cơ bản', sets: '3 hiệp × 30 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Bật nhẹ hai chân sang ngang đồng thời đưa tay lên, rồi trở về tư thế đứng. Có thể bước sang bên thay cho bật.' },
    { name: 'Chạy nâng cao đùi', detail: 'Tim mạch · Đùi · Core', level: 'Trung bình', sets: '3 hiệp × 25 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Chạy nhẹ tại chỗ và nâng gối luân phiên trong biên độ phù hợp. Tiếp đất êm, giữ thân người ổn định và giảm tốc khi cần.' },
    { name: 'Gót chạm mông', detail: 'Tim mạch · Đùi sau', level: 'Cơ bản', sets: '3 hiệp × 30 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Chạy nhẹ tại chỗ, lần lượt đưa gót về phía mông. Giữ nhịp vừa sức, tiếp đất nhẹ và có thể chuyển thành bước tại chỗ.' },
    { name: 'Leo núi chậm', detail: 'Tim mạch · Vai · Core', level: 'Cơ bản', sets: '3 hiệp × 30 giây', equipment: 'Thảm tập (tùy chọn)', time: '6 phút', description: 'Vào tư thế plank cao, lần lượt đưa gối về phía ngực. Giữ lưng ổn định và chọn tốc độ cho phép duy trì tư thế.' },
    { name: 'Squat bật nhẹ', detail: 'Tim mạch · Đùi · Mông', level: 'Trung bình', sets: '3 hiệp × 8 lần', equipment: 'Không cần dụng cụ', time: '6 phút', description: 'Thực hiện squat nông rồi bật nhẹ khỏi sàn nếu thấy thoải mái. Tiếp đất mềm bằng gối chùng; thay bằng squat đứng nếu cần.' },
    { name: 'Bước ngang chạm tay', detail: 'Tim mạch · Chân · Vai', level: 'Dễ', sets: '3 hiệp × 40 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Bước sang một bên rồi chạm tay về phía gối hoặc hông, sau đó đổi hướng. Giữ nhịp đều và không cần bật nhảy.' },
    { name: 'Đấm gió luân phiên', detail: 'Tim mạch · Vai · Core', level: 'Cơ bản', sets: '3 hiệp × 30 giây', equipment: 'Không cần dụng cụ', time: '5 phút', description: 'Đứng vững, đấm nhẹ luân phiên trước mặt trong tầm thoải mái. Giữ cổ tay thẳng, xoay thân vừa phải và tránh khóa khuỷu tay.' },
  ],
};

const EXERCISE_GROUPS = [...GROUPS, YOGA_GROUP, CARDIO_GROUP];
const GYM_GROUP = {
  id: 'gym', label: 'Gym', en: 'STRENGTH', icon: '🏋️',
  exercises: GROUPS.flatMap((group) => group.exercises.map((exercise) => ({ ...exercise, group: group.label }))),
};
const ALL_GROUP = {
  id: 'all', label: 'Tất cả', en: 'ALL WORKOUTS', icon: '✦',
  exercises: EXERCISE_GROUPS.flatMap((group) => group.exercises.map((exercise) => ({ ...exercise, group: group.label }))),
};
const LIBRARY_TYPES = [
  { id: 'all', label: 'Tất cả', description: 'Mọi loại bài tập', icon: 'all', group: ALL_GROUP },
  { id: 'gym', label: 'Gym', description: 'Sức mạnh & nhóm cơ', icon: 'gym', group: GYM_GROUP },
  { id: 'yoga', label: 'Yoga', description: 'Linh hoạt & thăng bằng', icon: 'yoga', group: YOGA_GROUP },
  { id: 'cardio', label: 'Cardio', description: 'Sức bền & nhịp tim', icon: 'cardio', group: CARDIO_GROUP },
];
const LIBRARY_GROUP_BY_ID = new Map([...EXERCISE_GROUPS, GYM_GROUP, ALL_GROUP].map((group) => [group.id, group]));

const WORKOUT_NAV = [
  { label: 'Tổng quan', icon: Home },
  { label: 'Chọn bài tập', icon: Dumbbell },
  { label: 'Lịch sử tập', icon: BarChart3 },
  { label: 'Thành tích', icon: Trophy },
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

function readLocalJson(key, fallback, isValid = () => true) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || 'null');
    return isValid(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function App({ membershipDocument = null }) {
  const [selectedId, setSelectedId] = useState('all');
  const [libraryType, setLibraryType] = useState('all');
  const [currentUser, setCurrentUser] = useState(null);
  const [activeMembership, setActiveMembership] = useState(membershipDocument);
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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [authModal, setAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authChallenge, setAuthChallenge] = useState(null);
  const [authEmail, setAuthEmail] = useState('');
  const [totpSetup, setTotpSetup] = useState(null);
  const [totpCode, setTotpCode] = useState('');
  const [recoveryCodes, setRecoveryCodes] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [exerciseConfigs, setExerciseConfigs] = useState(() => readLocalJson(
    EXERCISE_CONFIGS_STORAGE_KEY,
    {},
    (value) => value && typeof value === 'object' && !Array.isArray(value),
  ));
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(() => readLocalJson('fitbody-workout', [], Array.isArray).filter((item) => item && typeof item.name === 'string'));
  const [history, setHistory] = useState(() => readLocalJson(HISTORY_STORAGE_KEY, [], Array.isArray).filter((item) => item && typeof item === 'object'));
  const [activeSession, setActiveSession] = useState(() => readLocalJson(
    ACTIVE_SESSION_STORAGE_KEY,
    null,
    (value) => value && typeof value === 'object' && !Array.isArray(value) && Array.isArray(value.exercises),
  ));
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
  const [showUnityFitWorld, setShowUnityFitWorld] = useState(false);
  const [filter, setFilter] = useState('Tất cả');
  const authSyncHandlerRef = useRef(null);
  const cloudUserIdRef = useRef(null);
  const cloudSyncTimerRef = useRef(null);
  const nativeBackStateRef = useRef(null);
  const musicController = useGlobalMusic();
  useEffect(() => {
    if (!IS_ANDROID_APP) return undefined;
    FitBodyMobileUI.setOrientation({ orientation: showUnityFitWorld ? 'landscape' : 'portrait' }).catch(() => {});
    return () => {
      if (showUnityFitWorld) FitBodyMobileUI.setOrientation({ orientation: 'portrait' }).catch(() => {});
    };
  }, [showUnityFitWorld]);
  const selectedGroup = LIBRARY_GROUP_BY_ID.get(selectedId) || GROUPS[0];
  const weeklyStats = useMemo(() => getWorkoutStats(history), [history]);
  const progression = useMemo(() => getProgression(history), [history]);
  const totalExercisesCount = ALL_GROUP.exercises.length;
  const exercises = useMemo(() => selectedGroup.exercises.filter((exercise) => {
    const matchesText = `${exercise.name} ${exercise.detail} ${exercise.equipment}`.toLowerCase().includes(query.toLowerCase());
    const matchesLevel = filter === 'Tất cả' || exercise.level === filter;
    return matchesText && matchesLevel;
  }), [selectedGroup, query, filter]);
  const todayIndex = useMemo(() => getTodayDayIndex(), []);
  nativeBackStateRef.current = {
    activeNav,
    showUnityFitWorld,
    authModal,
    selectedExercise,
    showWorkoutPlayer,
    showThemePicker,
  };

  async function hydrateAccount(user) {
    setCurrentUser(user);
    if (IS_STANDALONE_FIREBASE_APP) {
      cloudUserIdRef.current = null;
      try {
        const remote = await loadFirebaseAccountData(user.id);
        if (remote.hasData) {
          setSaved(remote.data.saved);
          setHistory(remote.data.history);
          setActiveSession(remote.data.activeSession);
          setWeekPlan(normalizeWeekPlan(remote.data.weekPlan));
        } else {
          await saveFirebaseAccountData(user.id, { saved, history, activeSession, weekPlan });
        }
      } catch (error) {
        setToast(`Đã đăng nhập. Dữ liệu đang lưu trên máy; đồng bộ Firestore sẽ thử lại khi bạn thay đổi dữ liệu. ${error.message}`);
      } finally {
        cloudUserIdRef.current = user.id;
      }
      return;
    }

    // Web login still uses the Express session and account-data API.
    cloudUserIdRef.current = user.id;
    try {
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
    } catch (error) {
      setToast('Đã đăng nhập. Tạm thời chưa đồng bộ dữ liệu: ' + error.message);
    }
  }

  const hydrateAccountRef = useRef(hydrateAccount);
  hydrateAccountRef.current = hydrateAccount;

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
  useEffect(() => {
    if (!toast) return undefined;
    const duration = 2400;
    const timer = setTimeout(() => setToast(''), duration);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    let active = true;
    let authSyncGeneration = 0;
    const startupTimer = window.setTimeout(() => setShowStartup(false), 1800);
    if (!firebaseConfigured) {
      setToast('Firebase chưa được cấu hình cho ứng dụng. Hãy điền cấu hình web trong .env.local.');
      setAuthReady(true);
      return () => window.clearTimeout(startupTimer);
    }

    const syncFirebaseUserState = async (firebaseUser) => {
      const generation = ++authSyncGeneration;
      const isCurrent = () => active && generation === authSyncGeneration;
      if (!firebaseUser) {
        if (!isCurrent()) return;
        clearLocalAccountState();
        setAuthReady(true);
        return;
      }

      try {
        await refreshFirebaseUser(firebaseUser);
        if (!isCurrent()) return;
        setAuthEmail(firebaseUser.email || '');
        const hasEmailPassword = firebaseUser.providerData.some((provider) => provider.providerId === 'password');
        if (hasEmailPassword && !firebaseUser.emailVerified) {
          setCurrentUser(null);
          setAuthMode('verify-email');
          setAuthModal(true);
          setAuthReady(true);
          return;
        }

        let firebaseProfile = null;
        let legacyUser = null;
        if (IS_STANDALONE_FIREBASE_APP) {
          const fallbackName = firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'FITBODY';
          setCurrentUser({
            id: firebaseUser.uid,
            name: fallbackName,
            avatar: fallbackName.trim().charAt(0).toUpperCase() || 'U',
            email: firebaseUser.email || '',
            emailVerified: Boolean(firebaseUser.emailVerified),
            phone: '',
            providers: getFirebaseUserProviders(firebaseUser),
          });
          setActiveMembership(null);
          setAuthModal(false);
          setAuthChallenge(null);
          try {
            firebaseProfile = await loadFirebaseUserProfile(firebaseUser);
            if (!isCurrent()) return;
          } catch (error) {
            setToast(`Đã đăng nhập Firebase. Chưa tải được hồ sơ Firestore: ${error.message}`);
          }
        } else {
          const result = await apiRequest('/auth/me');
          if (!isCurrent()) return;
          if (result.requiresTwoFactor) {
            setCurrentUser(null);
            setAuthChallenge(result.challengeToken);
            setAuthMode('two-factor');
            setAuthModal(true);
            setAuthReady(true);
            return;
          }
          legacyUser = result.user;
          try {
            firebaseProfile = await loadFirebaseUserProfile(firebaseUser, result.user);
            if (!isCurrent()) return;
          } catch (error) {
            setToast(`Đăng nhập thành công nhưng chưa tải được membership từ Firestore: ${error.message}`);
          }
        }
        setActiveMembership(firebaseProfile?.membership || legacyUser?.membership || null);
        const displayName = firebaseProfile?.displayName || legacyUser?.name || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'FITBODY';
        const user = {
          ...(legacyUser || {}),
          id: firebaseUser.uid,
          name: displayName,
          avatar: displayName.trim().charAt(0).toUpperCase() || 'U',
          email: firebaseUser.email || legacyUser?.email || '',
          emailVerified: Boolean(firebaseUser.emailVerified),
          phone: firebaseProfile?.phone || legacyUser?.phone || '',
          providers: getFirebaseUserProviders(firebaseUser),
        };
        await hydrateAccountRef.current(user);
        if (!isCurrent()) return;
        setAuthModal(false);
        setAuthChallenge(null);
      } catch (error) {
        if (isCurrent()) {
          setCurrentUser(null);
          if (error.code === 'email_not_verified') {
            setAuthMode('verify-email');
            setAuthModal(true);
          }
          setToast(error.message);
        }
      } finally {
        if (isCurrent()) setAuthReady(true);
      }
    };

    const unsubscribe = subscribeToFirebaseAuth(syncFirebaseUserState, (error) => {
      if (!active) return;
      setToast(error.message || 'Không thể khôi phục phiên Firebase.');
      setAuthReady(true);
    });
    authSyncHandlerRef.current = syncFirebaseUserState;

    const refreshOnResume = () => {
      if (auth.currentUser) void syncFirebaseUserState(auth.currentUser);
    };
    window.addEventListener('focus', refreshOnResume);
    let appStateListener = null;
    if (Capacitor.isNativePlatform()) {
      void CapacitorApp.addListener('appStateChange', ({ isActive: isAppActive }) => {
        if (isAppActive) refreshOnResume();
      }).then((listener) => {
        if (active) appStateListener = listener;
        else void listener.remove();
      }).catch(() => {});
    }

    return () => {
      active = false;
      if (authSyncHandlerRef.current === syncFirebaseUserState) authSyncHandlerRef.current = null;
      unsubscribe();
      window.removeEventListener('focus', refreshOnResume);
      if (appStateListener) void appStateListener.remove();
      window.clearTimeout(startupTimer);
      window.clearTimeout(cloudSyncTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') return undefined;

    let active = true;
    let backButtonListener;
    CapacitorApp.addListener('backButton', () => {
      const state = nativeBackStateRef.current;
      if (state?.authModal) {
        setAuthModal(false);
        setAuthChallenge(null);
      } else if (state?.showUnityFitWorld) {
        setShowUnityFitWorld(false);
      } else if (state?.selectedExercise) {
        setSelectedExercise(null);
      } else if (state?.showWorkoutPlayer) {
        setShowWorkoutPlayer(false);
      } else if (state?.showThemePicker) {
        setShowThemePicker(false);
      } else if (state?.activeNav && state.activeNav !== 'Tổng quan') {
        setActiveNav('Tổng quan');
      } else {
        CapacitorApp.exitApp();
      }
    }).then((listener) => {
      if (active) backButtonListener = listener;
      else void listener.remove();
    }).catch((error) => {
      if (active) setToast(`Không thể khởi tạo nút quay lại: ${error.message}`);
    });

    return () => {
      active = false;
      void backButtonListener?.remove();
    };
  }, []);

  useEffect(() => {
    if (!currentUser?.id || cloudUserIdRef.current !== currentUser.id) return undefined;
    window.clearTimeout(cloudSyncTimerRef.current);
    cloudSyncTimerRef.current = window.setTimeout(() => {
      const data = { saved, history, activeSession, weekPlan };
      const save = IS_STANDALONE_FIREBASE_APP
        ? saveFirebaseAccountData(currentUser.id, data)
        : apiRequest('/account-data', { method: 'PUT', body: data });
      save.catch((error) => setToast(`Không thể đồng bộ dữ liệu: ${error.message}`));
    }, 900);
    return () => window.clearTimeout(cloudSyncTimerRef.current);
  }, [activeSession, currentUser?.id, history, saved, weekPlan]);

  useEffect(() => {
    if (IS_STANDALONE_FIREBASE_APP || activeNav !== 'Cài đặt' || !currentUser) return;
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
    for (const group of EXERCISE_GROUPS) {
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
    if (mode !== 'library') return;
    setPlannerMode('library');
  }

  function startWorkout(exercises = saved, { replace = false } = {}) {
    if (activeSession && !replace) {
      setShowWorkoutPlayer(true);
      setActiveNav('Tổng quan');
      return;
    }
    if (!exercises.length) {
      setActiveNav('Chọn bài tập');
      return;
    }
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
    setAuthEmail(email || authEmail);
    setAuthBusy(true);
    try {
      if (authMode === 'register') {
        await registerWithEmail({ name, email, phone, password });
        setAuthMode('verify-email');
        setToast('Đã gửi email xác minh. Hãy xác minh địa chỉ email trước khi đăng nhập.');
      } else if (authMode === 'login') {
        await loginWithEmail(email, password);
      } else if (authMode === 'verify-email') {
        const signedInEmail = auth.currentUser?.email?.toLowerCase();
        if (!signedInEmail || signedInEmail !== email.toLowerCase()) {
          throw new Error('Hãy đăng nhập vào đúng tài khoản chưa xác minh trước khi gửi lại email.');
        }
        await resendVerificationEmail(auth.currentUser);
        setToast('Đã gửi lại email xác minh. Hãy kiểm tra hộp thư đến.');
      } else if (authMode === 'forgot-password') {
        await sendPasswordReset(email);
        setToast('Nếu email thuộc tài khoản FITBODY, hướng dẫn đặt lại mật khẩu sẽ được gửi đến hộp thư.');
      } else if (authMode === 'change-password') {
        if (password !== confirmPassword) throw new Error('Mật khẩu xác nhận không khớp.');
        await changeFirebasePassword(auth.currentUser, String(form.get('currentPassword') || ''), password);
        setAuthModal(false);
        setToast('Mật khẩu Firebase đã được cập nhật.');
      } else if (authMode === 'two-factor') {
        const result = await apiRequest('/auth/2fa/verify', {
          method: 'POST',
          body: { challengeToken: authChallenge, code: String(form.get('code') || '') },
        });
        await hydrateAccount(result.user);
        setAuthModal(false);
        setAuthChallenge(null);
        setToast('Đăng nhập thành công.');
      }
    } catch (error) {
      if (error.code === 'email_not_verified') setAuthMode('verify-email');
      setToast(getFirebaseAuthMessage(error));
    } finally {
      setAuthBusy(false);
    }
  }

  async function loginWithGoogle() {
    if (authBusy) return;
    setAuthBusy(true);
    try {
      await loginWithGoogleProvider();
    } catch (error) {
      if (error?.code !== 'auth/popup-closed-by-user' && error?.code !== 'auth/cancelled-popup-request') {
        setToast(getFirebaseAuthMessage(error));
      }
    } finally {
      setAuthBusy(false);
    }
  }

  function clearLocalAccountState() {
    cloudUserIdRef.current = null;
    window.clearTimeout(cloudSyncTimerRef.current);
    for (const key of ['fitbody-workout', HISTORY_STORAGE_KEY, ACTIVE_SESSION_STORAGE_KEY, WEEK_PLAN_STORAGE_KEY]) {
      try { localStorage.removeItem(key); } catch { /* Ignore unavailable browser storage. */ }
    }
    setCurrentUser(null);
    setSaved([]);
    setHistory([]);
    setActiveSession(null);
    setWeekPlan(normalizeWeekPlan(null));
    setActiveMembership(null);
    setSessions([]);
    setTotpSetup(null);
    setTotpCode('');
    setRecoveryCodes([]);
    setAuthChallenge(null);
    setAuthModal(false);
    setAuthEmail('');
    setShowPassword(false);
    setActiveNav('Tổng quan');
  }

  async function logout() {
    let syncError = null;
    if (IS_STANDALONE_FIREBASE_APP && auth.currentUser && currentUser?.id) {
      try {
        await saveFirebaseAccountData(currentUser.id, { saved, history, activeSession, weekPlan });
      } catch (error) {
        syncError = error;
      }
    }
    try {
      if (!IS_STANDALONE_FIREBASE_APP) await apiRequest('/auth/logout', { method: 'POST' });
    } catch { /* Firebase sign-out below still clears the primary session. */ }
    try {
      await signOutFirebase();
    } catch (error) {
      setToast(getFirebaseAuthMessage(error));
    }
    clearLocalAccountState();
    setToast(syncError ? `Đã đăng xuất; lần đồng bộ cuối chưa thành công: ${syncError.message}` : 'Đã đăng xuất.');
  }

  async function saveProfile() {
    try {
      await saveFirebaseProfile(auth.currentUser, { name: currentUser.name, phone: currentUser.phone || '' });
      if (IS_STANDALONE_FIREBASE_APP) {
        setCurrentUser((previous) => ({ ...previous, avatar: previous.name.trim().charAt(0).toUpperCase() || 'U' }));
      } else {
        const { user } = await apiRequest('/auth/profile', {
          method: 'PUT',
          body: { name: currentUser.name, phone: currentUser.phone || '' },
        });
        setCurrentUser((previous) => ({ ...previous, ...user, id: previous.id, providers: previous.providers }));
      }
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
    try {
      await signOutFirebase();
    } catch { /* Revocation remains active even if local sign-out needs a retry. */ }
    clearLocalAccountState();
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
      <div className="startup-brand"><div className="brand-mark brand-logo"><img src={fitBodyBrandMark} alt="" aria-hidden="true" /></div><span>FITBODY</span></div>
      <div className="startup-loader"><span /></div>
      <p>Đang chuẩn bị không gian tập luyện...</p>
    </div>
    </div>;

  return <>
    <a className="skip-link" href="#main-content">Bỏ qua đến nội dung chính</a>
    <div className={`app-shell redesign-shell ${IS_ANDROID_APP ? 'android-app' : ''} ${sidebarCollapsed ? 'sidebar-collapsed' : ''} ${activeNav === 'FitWorld' ? 'mode-world' : 'mode-training'}`} data-platform={Capacitor.getPlatform()} data-theme={uiTheme} data-membership={getMembershipThemeId(activeMembership)} style={getMembershipTokens(getMembershipThemeId(activeMembership))}>
    {authReady && !currentUser && <main className="prelogin-screen">
      <div className="prelogin-glow prelogin-glow-one" />
      <div className="prelogin-glow prelogin-glow-two" />
      <header className="prelogin-header">
        <div className="prelogin-brand"><div className="brand-mark brand-logo"><img src={fitBodyBrandMark} alt="" aria-hidden="true" /></div><span>FITBODY</span></div>
        <div className="prelogin-header-actions"><span className="prelogin-world-label"><Globe size={15} aria-hidden="true" /> FITBODY × FITWORLD</span><button type="button" className="prelogin-login-small" onClick={() => openAuth('login')}>Đăng nhập</button></div>
      </header>
      <div className="prelogin-content">
        <div className="prelogin-copy">
          <div className="section-kicker"><Sparkles size={14} aria-hidden="true" /> HAI KHÔNG GIAN · MỘT HÀNH TRÌNH</div>
          <h1>Xin chào! Bạn muốn làm gì <span>hôm nay?</span></h1>
          <p>Chọn một chế độ để bắt đầu hành trình khỏe mạnh và vui hơn cùng FitBody nhé.</p>
          <div className="prelogin-mode-grid" aria-label="Hai khu vực chính">
            <article className="prelogin-mode-card prelogin-mode-training">
              <div className="prelogin-mode-card-head"><span className="prelogin-mode-icon"><Dumbbell size={23} aria-hidden="true" /></span><span className="prelogin-mode-index">01</span></div>
              <span className="prelogin-mode-kicker">FITBODY TRAINING</span>
              <h2>Tập luyện</h2>
              <p>Chọn bài tập, theo dõi buổi tập và xây dựng thói quen của riêng bạn.</p>
              <button type="button" className="prelogin-mode-action" onClick={() => { setActiveNav('Tổng quan'); openAuth('register'); }}>Bắt đầu tập luyện<ArrowRight size={17} aria-hidden="true" /></button>
            </article>
            <article className="prelogin-mode-card prelogin-mode-world">
              <div className="prelogin-mode-card-head"><span className="prelogin-mode-icon"><Globe size={23} aria-hidden="true" /></span><span className="prelogin-mode-index">02</span></div>
              <span className="prelogin-mode-kicker">FITWORLD · SOCIAL WORLD</span>
              <h2>Khám phá FitWorld</h2>
              <p>Tạo nhân vật, kết nối bạn bè và tham gia hoạt động trong thế giới 3D.</p>
              <button type="button" className="prelogin-mode-action" onClick={() => { setActiveNav('FitWorld'); openAuth('register'); }}>Vào FitWorld<ArrowRight size={17} aria-hidden="true" /></button>
            </article>
          </div>
          <div className="prelogin-trust"><Shield size={15} aria-hidden="true" /> Một tài khoản FitBody dùng cho cả hai khu vực</div>
        </div>
      </div>
    </main>}    <aside className="sidebar">
      <div className="brand"><div className="brand-mark brand-logo"><img src={fitBodyBrandMark} alt="" aria-hidden="true" /></div><span>FITBODY</span><button type="button" className="collapse-btn" onClick={() => setSidebarCollapsed((value) => !value)} aria-label={sidebarCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'} title={sidebarCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'}><ArrowLeft size={16} /></button></div>
      <div className="side-caption">CHỌN KHU VỰC</div>
      <nav className="primary-mode-nav" aria-label="Khu vực chính">
        <button type="button" className={`primary-mode-button ${activeNav !== 'FitWorld' ? 'active' : ''}`} onClick={() => setActiveNav('Tổng quan')} aria-current={activeNav !== 'FitWorld' ? 'page' : undefined}>
          <span className="primary-mode-icon"><Dumbbell size={19} aria-hidden="true" /></span><span className="primary-mode-copy"><strong>Tập luyện</strong><small>Bài tập & tiến độ</small></span><ChevronRight size={16} aria-hidden="true" />
        </button>
        <button type="button" className={`primary-mode-button primary-mode-world ${activeNav === 'FitWorld' ? 'active' : ''}`} onClick={() => currentUser ? setActiveNav('FitWorld') : openAuth('login')} aria-current={activeNav === 'FitWorld' ? 'page' : undefined}>
          <span className="primary-mode-icon"><Globe size={19} aria-hidden="true" /></span><span className="primary-mode-copy"><strong>FitWorld</strong><small>Thế giới 3D & bạn bè</small></span><ChevronRight size={16} aria-hidden="true" />
        </button>
      </nav>
      <div className="workout-nav-heading">TRONG KHU TẬP LUYỆN</div>
      <nav className="workout-nav" aria-label="Các trang tập luyện">{WORKOUT_NAV.map(({ label, icon: Icon }) => <button key={label} type="button" onClick={() => setActiveNav(label)} className={`workout-nav-item ${activeNav === label ? 'selected' : ''}`} aria-current={activeNav === label ? 'page' : undefined}><Icon size={17} aria-hidden="true" /><span>{label}</span></button>)}</nav>      <div className="sidebar-spacer" />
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
          <button className="icon-button" onClick={() => setActiveNav('Thành tích')} aria-label={`Thành tích: ${progression.unlockedCount} đã mở khóa`} title="Thành tích">
            <Trophy size={18} aria-hidden="true" />
            {progression.unlockedCount > 0 && <span className="icon-button-count">{progression.unlockedCount}</span>}
          </button>
          <button className="top-avatar" onClick={() => currentUser ? setActiveNav('Cài đặt') : openAuth()} aria-label={currentUser ? 'Mở cài đặt tài khoản' : 'Đăng nhập'}>{currentUser ? currentUser.avatar : 'B'}</button>
        </div>
      </header>
      {activeNav !== 'FitWorld' && <nav className="mobile-workout-nav" aria-label="Các trang tập luyện">{WORKOUT_NAV.map(({ label, icon: Icon }) => <button key={label} type="button" onClick={() => setActiveNav(label)} className={`mobile-workout-item ${activeNav === label ? 'selected' : ''}`} aria-current={activeNav === label ? 'page' : undefined}><Icon size={15} aria-hidden="true" /><span>{label === 'Tổng quan' ? 'Tổng quan' : label === 'Chọn bài tập' ? 'Bài tập' : label === 'Lịch sử tập' ? 'Lịch sử' : label}</span></button>)}</nav>}
      <div className="page-content">
        {activeNav === 'Tổng quan' ? <Dashboard
          userName={currentUser?.name}
          showFitWorld
          onOpenFitWorld={() => currentUser ? setActiveNav("FitWorld") : openAuth("login")}
          saved={saved}
          stats={weeklyStats}
          activeSession={activeSession}
          weekPlan={weekPlan}
          todayIndex={todayIndex}
          progression={progression}
          onStartWorkout={startWorkout}
          onResumeWorkout={() => setShowWorkoutPlayer(true)}
          onCancelWorkout={cancelWorkout}
          onChooseExercises={() => setActiveNav('Chọn bài tập')}
          onOpenAchievements={() => setActiveNav('Thành tích')}
          onStartPlanDay={startPlanDay}
        /> : activeNav === 'Lịch sử tập' ? <Suspense fallback={<div className="screen-loading" role="status">Đang tải lịch sử…</div>}>
          <WorkoutHistory
            history={history}
            activeSession={activeSession}
            groups={GROUPS.map((group) => group.label)}
            onReplay={startWorkout}
            onContinue={() => setActiveNav('Tổng quan')}
            onChooseExercises={() => setActiveNav('Chọn bài tập')}
          />
        </Suspense> : activeNav === 'Thành tích' ? <Suspense fallback={<div className="screen-loading" role="status">Đang tải thành tích…</div>}>
          <AchievementsPage
            progression={progression}
            userName={currentUser?.name}
            onStartWorkout={() => setActiveNav('Chọn bài tập')}
          />
        </Suspense> : activeNav === 'Cài đặt' && currentUser ? <section className="settings-page">
          <div className="settings-heading">
            <div><div className="section-kicker">CÀI ĐẶT</div><h1>Tài khoản &amp; Bảo mật</h1><p>Quản lý thông tin cá nhân, quyền truy cập và gói dịch vụ.</p></div>
            <button className="settings-back" onClick={() => setActiveNav('Tổng quan')}><ArrowLeft size={15} /> Quay lại</button>
          </div>
          <div className="settings-layout">
            <aside className="settings-nav">
              <button className="active"><User size={16} /> Thông tin cá nhân</button>
              <button><Shield size={16} /> Bảo mật đăng nhập</button>
              <button onClick={() => document.getElementById("membership-section")?.scrollIntoView({ behavior: "smooth", block: "start" })}><Dumbbell size={16} /> Gói dịch vụ</button>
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
                  {currentUser.providers.includes('Email') && <button className="security-row" onClick={() => openAuth('change-password')}><span className="security-row-icon"><Lock size={17} /></span><span><strong>Đổi mật khẩu</strong><small>Mật khẩu được quản lý an toàn bởi Firebase Authentication</small></span><ChevronRight size={16} /></button>}
                  {IS_STANDALONE_FIREBASE_APP ? <p className="session-empty">Bản Android dùng Firebase trực tiếp. TOTP đang lưu trên Express/PostgreSQL và chưa được chuyển sang Firebase MFA, nên không thể quản lý trong ứng dụng này.</p> : <>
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
                  </>}
                </div>
                <div className="linked-section">
                  <h3>Đăng nhập liên kết</h3>
                  <div className="linked-grid"><div className="linked-account"><span className="social-mark google">G</span><span><strong>Google</strong><small>{currentUser.providers.includes('Google') ? 'Đã liên kết' : 'Chưa liên kết'}</small></span></div></div>
                </div>
                {!IS_STANDALONE_FIREBASE_APP && <div className="linked-section">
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
                </div>}
              </section>

              <section className="settings-card" id="membership-section">
                <Suspense fallback={<div className="screen-loading" role="status">Đang tải gói dịch vụ…</div>}>
                  <MembershipCards membership={activeMembership} onOpenNative={Capacitor.getPlatform() === "android" ? () => FitBodyMobileUI.openMembership({ displayTier: activeMembership?.tier }).catch(() => setToast("Không thể mở màn hình thành viên.")) : null} />
                </Suspense>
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
          {plannerMode === 'library' && Capacitor.getPlatform() === "android" && <button className="membership-open" onClick={async () => {
            try {
              const result = await FitBodyMobileUI.openExerciseCatalog({ exercises: ALL_GROUP.exercises.map(exercise => ({ name: exercise.name, group: exercise.group, level: exercise.level })), displayTier: activeMembership?.tier });
              if (result.exerciseName) setSelectedExercise(findBaseExercise(result.exerciseName));
            } catch {
              setToast("Không thể mở thư viện Android.");
            }
          }}>Mở thư viện Android <span aria-hidden="true">›</span></button>}
          {plannerMode === 'library' && (
            <Suspense fallback={<div className="screen-loading" role="status">Đang tải thư viện bài tập…</div>}>
              <ExerciseLibraryPanel
                groups={libraryType === 'gym' ? [{ ...GYM_GROUP, label: 'Toàn thân' }, ...GROUPS] : []}
                selectedGroup={selectedGroup}
                onSelectGroup={setSelectedId}
                types={LIBRARY_TYPES.map(({ id, label, description, icon, group }) => ({ id, label, description, icon, count: group.exercises.length }))}
                activeType={libraryType}
                onSelectType={(type) => { setLibraryType(type); setSelectedId(type); setQuery(''); setFilter('Tất cả'); }}
                exercises={exercises}
                totalCount={selectedGroup.exercises.length}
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
            </Suspense>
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
              <span>{activeSession ? `${activeSession.exercises.length} bài tập đang thực hiện` : saved.length ? `${saved.length} bài · ${saved.reduce((sum, item) => sum + getExercisePlan(findBaseExercise(item), exerciseConfigs[item.name]).sets, 0)} hiệp tổng cộng` : 'Chọn bài tập để bắt đầu buổi tập'}</span>
            </div>
            <button onClick={() => { if (activeSession) { setShowWorkoutPlayer(true); } else if (saved.length) { startWorkout(saved); } else { setActiveNav('Chọn bài tập'); setToast('Hãy chọn bài tập trước khi bắt đầu'); } }}>{activeSession ? 'Tiếp tục' : saved.length ? 'Bắt đầu tập' : 'Chọn bài tập'} <ArrowRight size={15} /></button>
          </div>
        </section>
        <footer className="page-footer"><span>FITBODY <span className="footer-separator">·</span> Tập luyện theo cách của bạn</span><span><span className="footer-dot" /> Lưu tự động trên thiết bị và tài khoản</span></footer>
        </>}
      </div>
    </main>
    {IS_ANDROID_APP && activeNav !== 'FitWorld' && <nav className="android-bottom-nav" aria-label="Điều hướng chính">
      <button type="button" className={`android-tab ${activeNav === 'Tổng quan' ? 'active' : ''}`} onClick={() => setActiveNav('Tổng quan')} aria-current={activeNav === 'Tổng quan' ? 'page' : undefined}>
        <span className="android-tab-icon"><Home size={20} aria-hidden="true" /></span><span>Trang chủ</span>
      </button>
      <button type="button" className={`android-tab ${activeNav === 'Chọn bài tập' ? 'active' : ''}`} onClick={() => setActiveNav('Chọn bài tập')} aria-current={activeNav === 'Chọn bài tập' ? 'page' : undefined}>
        <span className="android-tab-icon"><Dumbbell size={20} aria-hidden="true" /></span><span>Bài tập</span>
      </button>
      <button type="button" className={`android-tab ${activeNav === 'Lịch sử tập' ? 'active' : ''}`} onClick={() => setActiveNav('Lịch sử tập')} aria-current={activeNav === 'Lịch sử tập' ? 'page' : undefined}>
        <span className="android-tab-icon"><BarChart3 size={20} aria-hidden="true" /></span><span>Lịch sử</span>
      </button>
      <button type="button" className={`android-tab ${activeNav === 'FitWorld' ? 'active' : ''}`} onClick={() => currentUser ? setActiveNav('FitWorld') : openAuth('login')} aria-current={activeNav === 'FitWorld' ? 'page' : undefined}>
        <span className="android-tab-icon"><Globe size={20} aria-hidden="true" /></span><span>FitWorld</span>
      </button>
      <button type="button" className={`android-tab ${activeNav === 'Cài đặt' ? 'active' : ''}`} onClick={() => currentUser ? setActiveNav('Cài đặt') : openAuth('login')} aria-current={activeNav === 'Cài đặt' ? 'page' : undefined}>
        <span className="android-tab-icon"><User size={20} aria-hidden="true" /></span><span>Tài khoản</span>
      </button>
    </nav>}
    {authModal && <div className="exercise-modal-backdrop auth-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthModal(false); }}>
      <section className={`auth-modal ${authMode === 'login' ? 'auth-modal-login' : ''}`} role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
        <button className="exercise-modal-close" onClick={() => setAuthModal(false)} aria-label="Đóng cửa sổ"><X size={19} /></button>
        {authMode === 'login' && <aside className="auth-intro"><span className="auth-intro-icon"><Dumbbell size={26} /></span><div><p className="auth-intro-kicker">FITBODY TRAINING</p><h3>Chào mừng trở lại</h3><p>Tiếp tục theo dõi buổi tập và mục tiêu của bạn.</p></div></aside>}<div className="auth-brand"><div className="brand-mark brand-logo"><img src={fitBodyBrandMark} alt="" aria-hidden="true" /></div><span>FITBODY</span></div>
        <div className="auth-heading">
          <div className="section-kicker">{authMode === 'change-password' ? 'BẢO MẬT TÀI KHOẢN' : authMode === 'register' ? 'TẠO TÀI KHOẢN AN TOÀN' : 'ĐĂNG NHẬP AN TOÀN'}</div>
          <h2 id="auth-modal-title">{({
            login: 'Đăng nhập tài khoản',
            register: 'Tạo tài khoản mới',
            'change-password': 'Đổi mật khẩu',
            'forgot-password': 'Quên mật khẩu?',
            'verify-email': 'Xác minh email',
            'two-factor': 'Xác thực hai bước',
          })[authMode]}</h2>
          <p>{({
            login: 'Tiếp tục hành trình rèn luyện của bạn.',
            register: 'Tạo mật khẩu Firebase an toàn và xác minh email để kích hoạt tài khoản.',
            'change-password': 'Nhập mật khẩu hiện tại và mật khẩu mới (tối thiểu 12 ký tự).',
            'forgot-password': 'Nhập email của bạn. Nếu tài khoản tồn tại, chúng tôi sẽ gửi liên kết đặt lại.',
            'verify-email': 'Nhập email đã đăng ký để gửi lại hướng dẫn xác minh.',
            'two-factor': 'Nhập mã 6 số từ ứng dụng Authenticator hoặc một mã khôi phục.',
          })[authMode]}</p>
        </div>
        {authMode === 'login' && <button className="google-button" type="button" onClick={loginWithGoogle} disabled={authBusy}><span className="google-g">G</span> Tiếp tục với Google</button>}
        {authMode === 'login' && <div className="auth-divider"><span />HOẶC<span /></div>}
        <form className="auth-form" onSubmit={submitAuth}>
          {authMode === 'register' && <label><span>Họ và tên</span><div className="auth-input"><User size={16} /><input name="name" type="text" autoComplete="name" minLength={1} maxLength={100} required /></div></label>}
          {['login', 'register', 'forgot-password', 'verify-email'].includes(authMode) && <label><span>Email</span><div className="auth-input"><Mail size={16} /><input name="email" type="email" autoComplete="email" defaultValue={authEmail} onChange={(event) => setAuthEmail(event.target.value)} placeholder="ban@example.com" required /></div></label>}
          {authMode === 'register' && <label><span>Số điện thoại <small>(không bắt buộc)</small></span><div className="auth-input"><Phone size={16} /><input name="phone" type="tel" autoComplete="tel" maxLength={32} placeholder="0901 234 567" /></div></label>}
          {authMode === 'change-password' && <label><span>Mật khẩu hiện tại</span><div className="auth-input"><Lock size={16} /><input name="currentPassword" type="password" autoComplete="current-password" required /></div></label>}
          {['login', 'register', 'change-password'].includes(authMode) && <label><span>{authMode === 'change-password' ? 'Mật khẩu mới' : 'Mật khẩu'}</span><div className="auth-input"><Lock size={16} /><input name="password" type={showPassword ? 'text' : 'password'} autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} minLength={authMode === 'login' ? 1 : 12} maxLength={128} placeholder={authMode === 'login' ? 'Nhập mật khẩu' : 'Tối thiểu 12 ký tự'} required /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>}
          {authMode === 'change-password' && <label><span>Xác nhận mật khẩu mới</span><div className="auth-input"><Lock size={16} /><input name="confirmPassword" type={showPassword ? 'text' : 'password'} autoComplete="new-password" minLength={12} maxLength={128} required /></div></label>}
          {authMode === 'two-factor' && <label><span>Mã xác thực</span><div className="auth-input"><Shield size={16} /><input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={32} required /></div></label>}
          {authMode === 'login' && <div className="auth-options"><span>Phiên đăng nhập được bảo vệ</span><button type="button" onClick={() => setAuthMode('forgot-password')}>Quên mật khẩu?</button></div>}
          <button className="auth-submit" type="submit" disabled={authBusy}>
            {authBusy ? 'Đang xử lý…' : ({
              login: 'Đăng nhập',
              register: 'Gửi email xác minh',
              'change-password': 'Cập nhật mật khẩu',
              'forgot-password': 'Gửi liên kết đặt lại',
              'verify-email': 'Gửi lại email xác minh',
              'two-factor': 'Xác nhận mã',
            })[authMode]} <ArrowRight size={16} />
          </button>
        </form>
        {['login', 'register'].includes(authMode)
          && auth.currentUser && !currentUser && authMode === 'login'
          ? <div className="auth-switch"><button type="button" onClick={() => { if (auth.currentUser) void authSyncHandlerRef.current?.(auth.currentUser); }}>Thử kết nối lại</button></div>
          : null}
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
      const aiSupport = getExerciseAiSupport(selectedExercise.name);
      return <div className="exercise-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedExercise(null); }}>
        <section className="exercise-modal" role="dialog" aria-modal="true" aria-labelledby="exercise-modal-title">
          <button className="exercise-modal-close" onClick={() => setSelectedExercise(null)} aria-label="Đóng chi tiết bài tập"><X size={19} /></button>
          <div className="section-kicker">CHI TIẾT BÀI TẬP · {(selectedExercise.group || baseExercise.group || 'BÀI TẬP').toUpperCase()}</div>
          <h2 id="exercise-modal-title">{selectedExercise.name}</h2>
          <div className="exercise-modal-meta"><span><Dumbbell size={14} />{formatExerciseSets(baseExercise, activeConfig)}</span><span><Clock3 size={14} />{selectedExercise.time}</span><span>{selectedExercise.level}</span><span className={`ai-support-badge ${aiSupport.supported ? (aiSupport.mode === 'hold' ? 'is-hold' : 'is-ai') : 'is-manual'}`}><Sparkles size={12} />{aiSupport.label}</span></div>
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
            <button
              type="button"
              className="modal-start-button"
              onClick={() => {
                const target = { ...selectedExercise, group: selectedExercise.group || baseExercise.group };
                setSelectedExercise(null);
                startWorkout([target], { replace: true });
              }}
            >
              <Play size={16} fill="currentColor" /> Bắt đầu tập ngay
            </button>
            <button className="modal-save-button" onClick={() => toggleSave(selectedExercise)}>{isSavedExercise ? <Check size={16} /> : <Plus size={16} />}{isSavedExercise ? 'Đã thêm vào danh sách tập' : 'Thêm vào danh sách tập'}</button>
            <button className="modal-save-button modal-plan-button" onClick={() => addExerciseToPlan(selectedExercise, selectedDayIndex)}><CalendarDays size={16} />Thêm vào lịch {DAY_LABELS[selectedDayIndex]}</button>
          </div>
        </section>
      </div>;
    })()}
    {showWorkoutPlayer && activeSession && <Suspense fallback={<div className="screen-loading workout-loading" role="status">Đang chuẩn bị buổi tập…</div>}>
      <WorkoutPlayer
        session={activeSession}
        music={musicController}
        onProgress={updateWorkoutProgress}
        onComplete={completeWorkout}
        onCancel={cancelWorkout}
        onMinimize={() => setShowWorkoutPlayer(false)}
      />
    </Suspense>}
    {activeNav === 'FitWorld' && currentUser && (
      <Suspense fallback={<div style={{ position: 'fixed', inset: 0, zIndex: 1100, display: 'grid', placeItems: 'center', background: '#e0f2fe', color: '#0f172a', fontWeight: 700 }}>Đang tải FitWorld 3D…</div>}>
        <FitWorldHub
          currentUser={currentUser}
          onOpenAuth={() => openAuth('login')}
          onLaunchUnity={() => setShowUnityFitWorld(true)}
          onExit={() => { setShowUnityFitWorld(false); setActiveNav('Tổng quan'); }}
        />
      </Suspense>
    )}
    {activeNav === 'FitWorld' && showUnityFitWorld && <div className="fitworld-unity-overlay" role="dialog" aria-label="FitWorld Unity">
      <button type="button" className="fitworld-unity-exit" onClick={() => setShowUnityFitWorld(false)} aria-label="Thoát FitWorld">Thoát FitWorld</button>
      <iframe title="FitWorld Unity gameplay" src="/fitworld/unity/index.html?mode=fitworld-gameplay" allow="autoplay; fullscreen; gamepad; gyroscope; accelerometer" />
    </div>}
    {toast && <div className="toast" role="status" aria-live="polite"><Check size={16} />{toast}</div>}
    </div>
  </>;
}

export default App;
