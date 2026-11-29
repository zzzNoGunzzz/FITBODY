function createGuide(question, summary, steps, environment, proportions, phases, animation, diagram) {
  return { question, summary, steps, environment, proportions, phases, animation, diagram };
}

export function getExerciseGuide(exercise) {
  const name = exercise.name.toLocaleLowerCase();

  if (/chống đẩy.*tường|wall push-up/.test(name)) {
    return createGuide(
      `Động tác ${exercise.name} thực hiện như thế nào?`,
      'Dùng tường làm điểm tựa: thân người nghiêng nhẹ như một khối thống nhất, hai tay tiếp xúc tường ở ngang ngực.',
      [
        'Đứng đối diện tường, đặt hai tay ngang ngực và rộng xấp xỉ vai. Bàn tay, cổ tay và khuỷu tay cùng hướng về điểm tựa.',
        'Bước chân lùi đến khi thân nghiêng nhẹ về tường. Gót chân vẫn chạm sàn; điều chỉnh khoảng cách theo chiều dài tay và mức kiểm soát, không cần cố định số centimet.',
        'Hít vào, gập khuỷu tay chếch khoảng 30–45° so với thân, đưa ngực gần tường mà không võng lưng.',
        'Thở ra, đẩy tường để trở về. Không nhún vai, nhấc gót hoặc ưỡn lưng để tạo thêm lực.',
      ],
      [
        ['Tường', 'Mặt tường vuông góc với sàn; lòng bàn tay là điểm tiếp xúc.'],
        ['Sàn', 'Hai bàn chân đặt vững, khoảng cách chân–tường tùy chiều dài cánh tay và độ khó mong muốn.'],
        ['Trục cơ thể', 'Đầu–vai–hông–gót gần cùng một đường, gần song song với tường.'],
      ],
      [
        'Hai tay rộng gần bằng bề rộng vai; bàn tay đặt ngang ngực.',
        'Chọn vị trí chân để khi gập khuỷu, ngực tiến gần tường mà gót vẫn trên sàn.',
      ],
      [
        {
          name: 'Đẩy ra · Điểm cao',
          values: [
            ['Thân người ↔ sàn', 'Khoảng 75–85°; phụ thuộc vị trí chân'],
            ['Thân người ↔ tường', 'Gần song song; nghiêng nhẹ để hai tay chạm tường'],
            ['Khuỷu tay', 'Gần duỗi nhưng không khóa cứng (khoảng 165–180°)'],
            ['Cẳng tay ↔ tường', 'Gần vuông góc khi cổ tay ở ngang ngực'],
          ],
        },
        {
          name: 'Hạ vào · Gần tường',
          values: [
            ['Khuỷu tay', 'Gập khoảng 75–100°, trong tầm vai thoải mái'],
            ['Khuỷu tay ↔ thân', 'Chếch khoảng 30–45°, không xoè ngang quá rộng'],
            ['Cẳng tay ↔ sàn', 'Gần song song nếu tay đặt ở ngang ngực'],
            ['Thân người', 'Giữ nguyên một đường, không gập tại hông'],
          ],
        },
      ],
      { elbowBottomDegrees: 82, elbowFlareDegrees: 38, bodyFloorDegrees: 82 },
      'wall',
    );
  }

  if (/chống đẩy|push-up|pushup/.test(name)) {
    return createGuide(
      `Động tác ${exercise.name} thực hiện như thế nào?`,
      'Tư thế chống đẩy được xác định bằng các điểm tì trên sàn và sự thẳng hàng của thân người; độ sâu phù hợp tùy tầm vận động của mỗi người.',
      [
        'Đặt hai tay trên sàn dưới hoặc hơi rộng hơn vai, các ngón tay xòe. Duỗi chân và chống bằng mũi chân; với biến thể chống đẩy gối, đầu gối thay mũi chân làm điểm tì.',
        'Siết bụng và mông, giữ đầu–vai–hông–gót chân gần cùng một đường. Cổ trung lập, mắt nhìn xuống sàn.',
        'Hít vào, hạ ngực giữa hai bàn tay. Khuỷu tay hướng chếch về phía sau, không xoè ngang thành chữ T.',
        'Dừng ở độ sâu còn kiểm soát được: ngực không cần chạm sàn; nếu vai khó chịu, giảm biên độ.',
        'Thở ra, đẩy sàn để trở về plank cao. Giữ hông không trễ xuống hoặc nhô cao trong cả lượt.',
      ],
      [
        ['Mặt sàn', 'Hai lòng bàn tay và mũi chân (hoặc đầu gối ở biến thể gối) là điểm tì.'],
        ['Đường thân', 'Đầu–vai–hông–gót gần thẳng hàng, gần song song với sàn; không ép theo một góc cố định.'],
        ['Vai ↔ cổ tay', 'Ở plank cao, cổ tay gần nằm dưới vai; khi hạ, có thể dịch nhẹ theo cấu trúc cơ thể.'],
        ['Cẳng tay ↔ sàn', 'Ở đáy, nhìn ngang thường thấy cẳng tay gần thẳng đứng.'],
      ],
      [
        'Khoảng cách hai tay thường xấp xỉ bề rộng vai; biến thể rộng/hẹp sẽ thay đổi mốc này.',
        'Giữ hai điểm tì trái–phải cân đối; bàn chân thường cách nhau gần bề rộng hông để ổn định.',
        'Độ sâu do tầm vận động quyết định: dừng khi vai còn thoải mái và thân người chưa mất đường thẳng.',
      ],
      [
        {
          name: 'Plank cao · Điểm cao',
          values: [
            ['Thân người ↔ sàn', 'Gần song song (mốc tham khảo khoảng 0–10°)'],
            ['Khuỷu tay', 'Gần duỗi (khoảng 165–180°), không khóa cứng'],
            ['Vai ↔ cổ tay', 'Cổ tay gần ở ngay dưới vai'],
            ['Đầu–hông–gót', 'Gần cùng một đường'],
          ],
        },
        {
          name: 'Hạ xuống · Điểm thấp',
          values: [
            ['Khuỷu tay', 'Gập khoảng 75–100° nếu phù hợp tầm vận động'],
            ['Khuỷu tay ↔ thân', 'Chếch khoảng 30–45° khi nhìn từ trên xuống'],
            ['Cẳng tay ↔ sàn', 'Gần vuông góc khi nhìn ngang'],
            ['Ngực ↔ sàn', 'Còn khoảng hở; không bắt buộc chạm sàn'],
          ],
        },
      ],
      { elbowBottomDegrees: 85, elbowFlareDegrees: 40 },
      'floor',
    );
  }

  if (/plank|giữ tư thế pike/.test(name)) {
    return createGuide(
      `Động tác ${exercise.name} thực hiện như thế nào?`,
      exercise.description || 'Giữ tư thế chắc chắn, siết cơ bụng và thở đều; dừng lại nếu xuất hiện đau nhói.',
      [
        'Vào đúng tư thế bắt đầu của bài và đặt các điểm tì vững chắc trên sàn.',
        'Siết nhẹ bụng và mông; giữ cổ trung lập, tránh võng lưng hoặc nín thở.',
        'Duy trì tư thế trong thời gian quy định. Nếu không giữ được kỹ thuật, nghỉ hoặc chuyển sang biến thể dễ hơn.',
      ],
      [
        ['Mặt sàn', 'Giữ các điểm tì ổn định; phân bố lực cân đối hai bên.'],
        ['Cột sống', 'Trung lập; không võng lưng hoặc gập cổ quá mức.'],
        ['Hông', 'Giữ ổn định, không xoay hoặc nhô cao ngoài chủ đích của bài.'],
      ],
      [
        'Khoảng cách hai tay/chân dựa theo tư thế của bài; điều chỉnh để không mất thăng bằng.',
        'Ưu tiên giữ đúng đường thân thay vì kéo dài thời gian bằng tư thế sai.',
      ],
      [
        {
          name: 'Trong suốt thời gian giữ',
          values: [
            ['Cột sống', 'Trung lập, không võng lưng'],
            ['Hông', 'Ổn định, không xoay'],
            ['Nhịp thở', 'Thở đều, không nín thở'],
          ],
        },
      ],
      {},
      'floor',
    );
  }

  return createGuide(
    `Động tác ${exercise.name} thực hiện như thế nào?`,
    exercise.description || exercise.detail || 'Thực hiện chậm, có kiểm soát và giữ tư thế thoải mái.',
    [
      'Bắt đầu ở tư thế vững chắc, chuẩn bị dụng cụ nếu bài tập yêu cầu.',
      'Di chuyển chậm theo hướng dẫn của bài, giữ khớp và cột sống ở vị trí thoải mái.',
      'Trở về vị trí đầu có kiểm soát, thở đều và dừng nếu thấy đau hoặc chóng mặt.',
    ],
    [
      ['Điểm tựa', 'Giữ tiếp xúc vững với sàn hoặc dụng cụ trong suốt chuyển động.'],
      ['Trục cơ thể', 'Giữ ổn định, không dùng đà để hoàn thành lượt.'],
      ['Biên độ', 'Chỉ di chuyển trong tầm vận động thoải mái.'],
    ],
    [
      'Căn chỉnh tư thế theo tỷ lệ cơ thể và vị trí dụng cụ; không có một khoảng cách tuyệt đối phù hợp với mọi người.',
      'Điều chỉnh tải và biên độ nếu phải nghiêng, xoay hoặc mất thăng bằng để hoàn thành lượt.',
    ],
    [
      {
        name: 'Vị trí bắt đầu',
        values: [
          ['Khớp chính', 'Trung lập, không khóa cứng'],
          ['Điểm tựa', 'Vững và cân đối hai bên'],
          ['Nhịp thở', 'Thở đều, không nín thở'],
        ],
      },
      {
        name: 'Trong chuyển động',
        values: [
          ['Biên độ', 'Trong tầm kiểm soát, không gây đau'],
          ['Thân người', 'Ổn định, không dùng đà'],
          ['Dụng cụ', 'Giữ khoảng cách phù hợp với chiều dài tay/chân'],
        ],
      },
    ],
    {},
    'floor',
  );
}
