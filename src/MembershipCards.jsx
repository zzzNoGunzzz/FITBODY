import React from 'react';
import { Activity, Crown, Gem } from 'lucide-react';
import { getMembershipThemeId } from './membershipTheme.js';

const plans = [
  { id: 'regular', name: 'Regular', icon: Activity, description: 'Bắt đầu hành trình tập luyện với giao diện sáng.', color: '#1677E8' },
  { id: 'pro', name: 'Pro', icon: Crown, description: 'Gói cao cấp với bảng màu tím.', color: '#7545D8' },
  { id: 'ultra', name: 'Ultra', icon: Gem, description: 'Gói cao cấp nhất với bảng màu champagne.', color: '#A77B32' },
];

function formatDate(value) {
  if (!value) return null;
  const date = typeof value.toDate === 'function' ? value.toDate() : new Date(value);
  return Number.isNaN(date.getTime()) ? null : new Intl.DateTimeFormat('vi-VN').format(date);
}

// Render a supplied membership document. No membership is inferred when it is unavailable.
export default function MembershipCards({ membership, onOpenNative }) {
  const known = membership && ['REGULAR', 'PRO', 'ULTRA'].includes(membership.tier);
  const current = known ? getMembershipThemeId(membership.tier) : null;
  const start = formatDate(membership?.startedAt);
  const end = formatDate(membership?.expiresAt);
  return <div className="membership-panel">
    <div className="membership-heading">
      <div className="section-kicker">FITBODY MEMBERSHIP</div>
      <h2>Gói thành viên</h2>
      <p>{current ? 'Thông tin gói được cung cấp cho tài khoản của bạn.' : 'Chưa có thông tin gói thành viên được đồng bộ.'}</p>
    </div>
    {onOpenNative ? <button className="membership-open" onClick={onOpenNative}>Mở trang thành viên <span aria-hidden="true">›</span></button> : <><div className="membership-cards">
      {plans.map(({ id, name, icon: Icon, description, color }) => <article key={id} className="membership-card" style={{ '--plan-color': color }}>
        <div className="membership-card-top"><span className="membership-icon"><Icon size={21} /></span>
          {current === id && <span className="membership-current">Gói hiện tại</span>}
        </div>
        <h3>{name}</h3><p>{description}</p>
        {current === id && <div className="membership-dates">
          {membership.status && <span>Trạng thái: {membership.status}</span>}
          {start && <span>Bắt đầu: {start}</span>}
          {end && <span>Hết hạn: {end}</span>}
        </div>}
      </article>)}
    </div>
    <p className="membership-note">Nâng cấp trong ứng dụng · Sắp ra mắt</p></>}
  </div>;
}
