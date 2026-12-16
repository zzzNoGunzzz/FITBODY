import { useEffect, useState } from 'react';

const UNITY_BUILD_URL = `${import.meta.env.BASE_URL}unity-avatar/index.html`;

function UnityAvatarPreview({ gender, outfit, fallback }) {
  const [buildStatus, setBuildStatus] = useState('checking');

  useEffect(() => {
    let active = true;

    fetch(UNITY_BUILD_URL, { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        if (active) setBuildStatus(response.ok ? 'available' : 'missing');
      })
      .catch((error) => {
        console.error('Unable to check the Unity WebGL avatar build.', error);
        if (active) setBuildStatus('failed');
      });

    return () => {
      active = false;
    };
  }, []);

  if (buildStatus !== 'available') {
    return (
      <>
        {fallback}
        {buildStatus !== 'checking' && (
          <div className="unity-avatar-load-error" role={buildStatus === 'failed' ? 'alert' : 'status'}>
            {buildStatus === 'failed'
              ? 'Không thể kiểm tra bản Unity 3D. Đang hiển thị model dự phòng.'
              : 'Chưa tìm thấy bản Unity WebGL. Đang hiển thị model dự phòng.'}
          </div>
        )}
      </>
    );
  }

  const previewUrl = new URL(UNITY_BUILD_URL, window.location.href);
  previewUrl.searchParams.set('gender', gender);
  previewUrl.searchParams.set('outfit', outfit);

  return (
    <iframe
      key={`${gender}-${outfit}`}
      className="unity-avatar-frame"
      src={previewUrl.toString()}
      title={`Mô hình FITBODY ${gender === 'female' ? 'nữ' : 'nam'} 3D`}
      allow="fullscreen"
    />
  );
}

export default UnityAvatarPreview;
