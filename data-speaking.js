/* TOEIC 90 – Giao tiếp thực tế, thử thách viết, trích dẫn, tài liệu & chiến lược thi */
window.TD = window.TD || {};

TD.scenarios = [
  { id: 1, icon: '👋', title: 'Chào hỏi & small talk nơi làm việc', level: 'A2', context: 'Gặp đồng nghiệp ở thang máy, hành lang hoặc bếp công ty.', tip: 'Hỏi thăm ngắn gọn 1–2 câu rồi kết thúc lịch sự. Đừng sợ câu trả lời ngắn — hãy hỏi thêm một câu mở rộng.',
    phrases: [
      ['Good morning! How are you doing today?', 'Chào buổi sáng! Hôm nay bạn thế nào?'],
      ['How was your weekend?', 'Cuối tuần của bạn thế nào?'],
      ['Did you have a nice holiday?', 'Bạn có kỳ nghỉ vui không?'],
      ['It\'s good to see you again.', 'Rất vui được gặp lại bạn.'],
      ['I\'m doing well, thanks. How about you?', 'Tôi khỏe, cảm ơn. Còn bạn thì sao?'],
      ['Have a great day! See you at the meeting.', 'Chúc một ngày tốt lành! Hẹn gặp ở cuộc họp.']
    ],
    prompt: 'Hãy tưởng tượng bạn gặp đồng nghiệp vào sáng thứ Hai. Chào, hỏi về cuối tuần của họ và kết thúc cuộc trò chuyện trong 45–60 giây.',
    sample: 'Good morning, Anna! How was your weekend? ... That sounds great. I stayed home and watched a movie with my family. Anyway, I have to get to a meeting. Have a great day! See you later.'
  },
  { id: 2, icon: '🙋', title: 'Giới thiệu bản thân & công việc', level: 'A2', context: 'Gặp đối tác, đồng nghiệp mới hoặc trong buổi networking.', tip: 'Cấu trúc 3 câu: tên + vị trí/công ty + một chi tiết thú vị. Nói chậm, rõ, mỉm cười.',
    phrases: [
      ['Hi, I\'m Huy. I work in the marketing department.', 'Chào, tôi là Huy. Tôi làm ở phòng marketing.'],
      ['I\'ve been with the company for three years.', 'Tôi đã làm việc ở công ty được ba năm.'],
      ['My main responsibility is managing social media.', 'Trách nhiệm chính của tôi là quản lý mạng xã hội.'],
      ['What do you do at your company?', 'Bạn làm gì ở công ty của bạn?'],
      ['Nice to meet you. Here\'s my business card.', 'Rất vui được gặp bạn. Đây là danh thiếp của tôi.'],
      ['I\'m looking forward to working with you.', 'Tôi mong được hợp tác với bạn.']
    ],
    prompt: 'Giới thiệu bản thân trong 60 giây: tên, công việc hiện tại, một dự án bạn đang làm và mục tiêu học tiếng Anh của bạn.',
    sample: 'Hello, my name is Huy. I work as an engineer at a manufacturing company. My main responsibility is checking product quality. At the moment, I\'m working on a project to improve our production process. I\'m learning English because I want to communicate with foreign partners and get a higher TOEIC score.'
  },
  { id: 3, icon: '🙏', title: 'Nhờ giúp đỡ & đề nghị lịch sự', level: 'A2', context: 'Nhờ đồng nghiệp, quản lý hoặc bộ phận khác hỗ trợ.', tip: 'Dùng Could you / Would you mind / Do you think you could...? để lịch sự hơn Can you. Luôn nói lý do ngắn gọn và cảm ơn.',
    phrases: [
      ['Could you help me with this report?', 'Bạn có thể giúp tôi với báo cáo này không?'],
      ['Would you mind checking these figures for me?', 'Bạn có phiền kiểm tra giúp tôi những số liệu này không?'],
      ['Do you have a minute to look at this?', 'Bạn có một phút xem cái này không?'],
      ['I was wondering if you could send me the file.', 'Tôi tự hỏi liệu bạn có thể gửi cho tôi file được không.'],
      ['That would be a great help. Thank you so much.', 'Như vậy là giúp tôi rất nhiều. Cảm ơn bạn nhiều.'],
      ['No problem. I\'ll take care of it right away.', 'Không vấn đề gì. Tôi sẽ xử lý ngay.']
    ],
    prompt: 'Nhờ đồng nghiệp kiểm tra giúp bảng số liệu trước cuộc họp lúc 3 giờ chiều. Nói lời nhờ, giải thích lý do và cảm ơn (45–60 giây).',
    sample: 'Hi Tom, do you have a minute? I\'m preparing the sales report for our meeting at three o\'clock, and I was wondering if you could check these figures for me. I want to make sure there are no mistakes. That would be a great help. Thank you so much!'
  },
  { id: 4, icon: '😔', title: 'Xin lỗi & xử lý hiểu lầm', level: 'B1', context: 'Bạn trễ hạn, gửi nhầm file hoặc hiểu sai yêu cầu.', tip: 'Nhận lỗi ngắn gọn, giải thích (không đổ lỗi), đưa giải pháp và thời hạn cụ thể.',
    phrases: [
      ['I\'m sorry for the delay. I\'ll send it right away.', 'Xin lỗi vì sự chậm trễ. Tôi sẽ gửi ngay.'],
      ['I apologize for the confusion. Let me clarify.', 'Tôi xin lỗi vì sự nhầm lẫn. Để tôi làm rõ.'],
      ['That was my mistake. I\'ll fix it today.', 'Đó là lỗi của tôi. Tôi sẽ sửa hôm nay.'],
      ['I\'m afraid I misunderstood your request.', 'Tôi e rằng tôi đã hiểu nhầm yêu cầu của bạn.'],
      ['To make up for it, I\'ll finish it by 5 p.m.', 'Để bù lại, tôi sẽ hoàn thành trước 5 giờ chiều.'],
      ['Thank you for your patience and understanding.', 'Cảm ơn bạn đã kiên nhẫn và thông cảm.']
    ],
    prompt: 'Bạn gửi nhầm phiên bản báo cáo cho quản lý. Hãy xin lỗi, giải thích ngắn gọn và hứa gửi bản đúng trước 4 giờ chiều (45–60 giây).',
    sample: 'Dear Mr. Brown, I\'m sorry for sending you the wrong version of the report this morning. That was my mistake—I attached an old file by accident. I have checked the correct version and will send it to you within ten minutes. I apologize for the confusion and appreciate your patience.'
  },
  { id: 5, icon: '👂', title: 'Hỏi lại khi không nghe rõ', level: 'A2', context: 'Họp, gọi điện hoặc video call với đối tác nước ngoài.', tip: 'Đừng gật đầu cho qua! Hãy hỏi lại lịch sự. Người bản xứ cũng làm vậy mỗi ngày.',
    phrases: [
      ['Sorry, could you say that again, please?', 'Xin lỗi, bạn có thể nói lại được không?'],
      ['Could you speak a little more slowly, please?', 'Bạn có thể nói chậm hơn một chút được không?'],
      ['I didn\'t quite catch that. Could you repeat it?', 'Tôi chưa nghe rõ lắm. Bạn có thể nhắc lại không?'],
      ['Do you mean the meeting is on Friday?', 'Ý bạn là cuộc họp vào thứ Sáu phải không?'],
      ['Could you spell that for me, please?', 'Bạn có thể đánh vần giúp tôi được không?'],
      ['So, just to confirm, the deadline is next Monday.', 'Vậy để xác nhận lại, hạn chót là thứ Hai tới.']
    ],
    prompt: 'Trong cuộc gọi, khách hàng nói nhanh một địa chỉ email. Hãy hỏi lại, đề nghị nói chậm hơn, đánh vần và xác nhận lại (45–60 giây).',
    sample: 'I\'m sorry, I didn\'t quite catch your email address. Could you say that again a little more slowly, please? ... Could you spell that for me? ... So, just to confirm, it\'s l-i-n-h at brightwave dot com. Thank you!'
  },
  { id: 6, icon: '💬', title: 'Họp: nêu ý kiến & đồng ý / phản đối lịch sự', level: 'B1', context: 'Cuộc họp nhóm, trao đổi về kế hoạch hoặc giải pháp.', tip: 'Phản đối ý kiến, đừng phản đối con người. Dùng "I see your point, but..." hoặc "That\'s a good idea; however..."',
    phrases: [
      ['In my opinion, we should focus on the local market first.', 'Theo tôi, chúng ta nên tập trung vào thị trường trong nước trước.'],
      ['I agree with you on that point.', 'Tôi đồng ý với bạn ở điểm đó.'],
      ['That\'s a good idea, but we need to consider the cost.', 'Đó là ý hay, nhưng chúng ta cần cân nhắc chi phí.'],
      ['I see your point; however, I have a different view.', 'Tôi hiểu ý bạn; tuy nhiên tôi có quan điểm khác.'],
      ['Could I add something here?', 'Tôi có thể bổ sung một chút được không?'],
      ['So we all agree to move forward with this plan?', 'Vậy tất cả chúng ta đồng ý tiến hành kế hoạch này chứ?']
    ],
    prompt: 'Trong cuộc họp, đồng nghiệp đề xuất tăng ngân sách quảng cáo. Hãy nêu ý kiến của bạn, đồng ý một phần và đề xuất phương án thay thế (60 giây).',
    sample: 'Thanks, Anna. I see your point about increasing the advertising budget. It could help us reach more customers. However, I think we should also consider our limited budget this quarter. Maybe we can start with a smaller campaign on social media and measure the results first. What do you think?'
  },
  { id: 7, icon: '❓', title: 'Họp: đặt câu hỏi & xác nhận thông tin', level: 'B1', context: 'Bạn cần làm rõ nhiệm vụ, thời hạn hoặc người phụ trách.', tip: 'Dùng câu hỏi mở (What/When/Who/How) và luôn nhắc lại thông tin quan trọng để xác nhận.',
    phrases: [
      ['Could you clarify what you mean by "ASAP"?', 'Bạn có thể làm rõ "ASAP" nghĩa là khi nào không?'],
      ['Who will be responsible for contacting the client?', 'Ai sẽ chịu trách nhiệm liên hệ khách hàng?'],
      ['When exactly do you need the final version?', 'Chính xác khi nào bạn cần bản cuối cùng?'],
      ['Just to make sure I understand, the deadline is Wednesday.', 'Để chắc tôi hiểu đúng, hạn chót là thứ Tư.'],
      ['What are the next steps after this meeting?', 'Các bước tiếp theo sau cuộc họp này là gì?'],
      ['Could you send me a summary by email?', 'Bạn có thể gửi cho tôi bản tóm tắt qua email không?']
    ],
    prompt: 'Quản lý giao bạn chuẩn bị slide cho buổi thuyết trình khách hàng. Hãy hỏi rõ số slide, thời hạn, người duyệt nội dung và xác nhận lại (60 giây).',
    sample: 'Thank you for the update. Just to make sure I understand, you need the slides by Wednesday afternoon. How many slides would you like—about ten? And who will review the content before we send it to the client? Could you send me a short summary by email after this meeting?'
  },
  { id: 8, icon: '📞', title: 'Điện thoại công việc: gọi & để lại lời nhắn', level: 'B1', context: 'Gọi khách hàng, đồng nghiệp hoặc nghe máy từ số lạ.', tip: 'Khi gọi: chào – giới thiệu tên/công ty – lý do gọi. Khi để lại lời nhắn: tên, số điện thoại, nội dung, thời gian liên hệ lại.',
    phrases: [
      ['Hello, this is Huy from Delta Company. May I speak to Ms. Lee?', 'Xin chào, tôi là Huy từ công ty Delta. Tôi có thể nói chuyện với cô Lee không?'],
      ['I\'m calling about the order we placed last week.', 'Tôi gọi về đơn hàng chúng tôi đặt tuần trước.'],
      ['Could you hold on for a moment, please?', 'Bạn có thể giữ máy một chút được không?'],
      ['I\'m afraid she\'s in a meeting right now.', 'Tôi e rằng cô ấy đang họp.'],
      ['Could I leave a message for her?', 'Tôi có thể để lại lời nhắn cho cô ấy không?'],
      ['Please ask her to call me back at 555-0182 before noon.', 'Vui lòng nhắn cô ấy gọi lại cho tôi theo số 555-0182 trước buổi trưa.']
    ],
    prompt: 'Gọi cho khách hàng để xác nhận cuộc hẹn vào 2 giờ chiều mai nhưng họ không nghe máy. Để lại lời nhắn đầy đủ (45–60 giây).',
    sample: 'Hello, this is Huy from Delta Company. I\'m calling to confirm our appointment tomorrow at two o\'clock. Since I couldn\'t reach you, please call me back at 555-0182 before five o\'clock today. Thank you, and have a nice day.'
  },
  { id: 9, icon: '✉️', title: 'Email & tin nhắn công việc', level: 'B1', context: 'Viết email xin thông tin, xác nhận hoặc cập nhật tiến độ.', tip: 'Email ngắn gọn: Subject rõ ràng + Dear... + mục đích ở câu đầu + chi tiết + hành động mong muốn + Thanks/Sincerely.',
    phrases: [
      ['I am writing to inquire about the delivery date.', 'Tôi viết thư để hỏi về ngày giao hàng.'],
      ['Please find the report attached to this email.', 'Vui lòng xem báo cáo đính kèm trong email này.'],
      ['Could you please confirm receipt of this email?', 'Bạn vui lòng xác nhận đã nhận được email này nhé?'],
      ['I look forward to hearing from you soon.', 'Tôi mong sớm nhận được phản hồi từ bạn.'],
      ['Please let me know if you need any further information.', 'Vui lòng cho tôi biết nếu bạn cần thêm thông tin.'],
      ['Thank you for your prompt attention to this matter.', 'Cảm ơn bạn đã nhanh chóng xử lý vấn đề này.']
    ],
    prompt: 'Nói (hoặc viết) một email ngắn gửi nhà cung cấp: xác nhận đơn hàng số 5072, hỏi ngày giao hàng dự kiến và đề nghị phản hồi trước thứ Sáu (60 giây).',
    sample: 'Dear Mr. Bradley, I am writing to confirm our order number 5072 for ten standing desks. Could you please let me know the expected delivery date? We need the items before the end of this month, so I would appreciate your reply by Friday. Thank you for your prompt attention to this matter. Best regards, Huy.'
  },
  { id: 10, icon: '📅', title: 'Sắp xếp & thay đổi lịch hẹn', level: 'A2', context: 'Đặt lịch họp, hẹn khách hàng hoặc dời lịch.', tip: 'Đưa ra 2 lựa chọn thời gian để dễ chốt. Luôn xác nhận lại ngày giờ cuối cùng.',
    phrases: [
      ['Are you available for a meeting on Tuesday morning?', 'Bạn có rảnh họp vào sáng thứ Ba không?'],
      ['How about 10 a.m. on Thursday?', 'Thứ Năm lúc 10 giờ thì sao?'],
      ['I\'m afraid I have another appointment at that time.', 'Tôi e rằng tôi có cuộc hẹn khác vào giờ đó.'],
      ['Would Wednesday afternoon work for you?', 'Chiều thứ Tư có tiện cho bạn không?'],
      ['Let\'s reschedule it for next Monday at 2 p.m.', 'Hãy dời lịch sang thứ Hai tới lúc 2 giờ chiều.'],
      ['Great, I\'ll send you a calendar invitation.', 'Tuyệt, tôi sẽ gửi bạn lời mời lịch.']
    ],
    prompt: 'Khách hàng muốn họp vào thứ Năm nhưng bạn bận. Đề nghị dời sang thứ Sáu, đưa ra hai mốc giờ và chốt lịch (45–60 giây).',
    sample: 'Thank you for your email. I\'m afraid I have another appointment on Thursday morning. Would Friday work for you? How about 9:30 or 2 p.m.? ... Great, 2 p.m. on Friday works for me too. I\'ll send you a calendar invitation right away.'
  },
  { id: 11, icon: '🎤', title: 'Thuyết trình ngắn: mở đầu – chuyển ý – kết luận', level: 'B1', context: 'Trình bày 2–3 phút trong cuộc họp nhóm.', tip: 'Nói chậm hơn bình thường, dừng 1–2 giây sau ý quan trọng. Dùng các cụm "chuyển ý" để người nghe theo kịp.',
    phrases: [
      ['Good morning, everyone. Today I\'d like to talk about our sales results.', 'Chào mọi người. Hôm nay tôi muốn nói về kết quả bán hàng của chúng ta.'],
      ['First, let me give you a quick overview.', 'Đầu tiên, để tôi tóm tắt nhanh.'],
      ['As you can see from this chart, sales increased by 15 percent.', 'Như các bạn thấy trên biểu đồ, doanh số tăng 15%.'],
      ['Moving on to the next point, let\'s look at customer feedback.', 'Chuyển sang ý tiếp theo, hãy xem phản hồi khách hàng.'],
      ['To sum up, we have three key priorities for next quarter.', 'Tóm lại, chúng ta có ba ưu tiên chính cho quý tới.'],
      ['Thank you for listening. I\'m happy to answer any questions.', 'Cảm ơn đã lắng nghe. Tôi sẵn sàng trả lời câu hỏi.']
    ],
    prompt: 'Trình bày 60–90 giây về kết quả học TOEIC của bạn tháng này: mở đầu, 2 điểm chính (từ vựng, nghe hiểu), 1 khó khăn và kế hoạch tháng tới.',
    sample: 'Good morning, everyone. Today I\'d like to share my English learning results this month. First, I learned about 150 new words and reviewed them every day. Second, my listening score improved because I practiced Part 3 every evening. However, reading is still my weakest skill. Moving on to next month, I will spend more time on Part 7 and do a full mock test every Sunday. To sum up, I\'m making progress, but I need to keep practicing consistently. Thank you.'
  },
  { id: 12, icon: '📊', title: 'Báo cáo tiến độ & giải thích số liệu', level: 'B1', context: 'Cập nhật dự án hoặc báo cáo doanh số trong cuộc họp.', tip: 'Dùng thì hiện tại hoàn thành cho tiến độ ("We have completed...") và quá khứ đơn cho số liệu đã xảy ra ("Sales rose...").',
    phrases: [
      ['We have completed about 80 percent of the project.', 'Chúng tôi đã hoàn thành khoảng 80% dự án.'],
      ['Sales rose by 12 percent compared with last quarter.', 'Doanh số tăng 12% so với quý trước.'],
      ['We are slightly behind schedule because of the supplier delay.', 'Chúng tôi hơi chậm tiến độ vì nhà cung cấp giao trễ.'],
      ['We expect to finish the remaining work by Friday.', 'Chúng tôi dự kiến hoàn thành phần việc còn lại trước thứ Sáu.'],
      ['The main challenge is the limited budget.', 'Thách thức chính là ngân sách hạn hẹp.'],
      ['Do you have any questions about the figures?', 'Các bạn có câu hỏi gì về số liệu không?']
    ],
    prompt: 'Báo cáo tiến độ dự án trong 60 giây: đã làm được gì (80%), một số liệu tăng/giảm, một khó khăn và kế hoạch tuần tới.',
    sample: 'Good morning. Here is a quick update on our project. We have completed about 80 percent of the work, and we are on track for the deadline. Last week, online sales rose by 12 percent compared with the week before. However, we are slightly behind schedule on the design part because of a supplier delay. We expect to finish it by Friday. Do you have any questions?'
  },
  { id: 13, icon: '🤝', title: 'Đàm phán & thương lượng đơn giản', level: 'B1', context: 'Thương lượng giá, thời hạn giao hàng hoặc điều kiện hợp đồng.', tip: 'Lịch sự nhưng rõ ràng: nêu mong muốn – đưa lý do – đề xuất phương án dung hòa.',
    phrases: [
      ['Is there any flexibility on the price?', 'Giá có linh động được không?'],
      ['If we order a larger quantity, could you offer a discount?', 'Nếu chúng tôi đặt số lượng lớn hơn, bạn có thể giảm giá không?'],
      ['That\'s a little higher than our budget.', 'Giá đó hơi cao hơn ngân sách của chúng tôi.'],
      ['Could we meet halfway at $45 per unit?', 'Chúng ta có thể dung hòa ở mức 45 đô một sản phẩm không?'],
      ['What if we pay 50 percent in advance?', 'Nếu chúng tôi trả trước 50% thì sao?'],
      ['That sounds reasonable. Let\'s put it in writing.', 'Nghe hợp lý đấy. Hãy ghi lại thành văn bản.']
    ],
    prompt: 'Nhà cung cấp báo giá 50 đô/sản phẩm, ngân sách của bạn là 42 đô. Hãy thương lượng giá, đề nghị đặt số lượng lớn hơn và chốt phương án (60 giây).',
    sample: 'Thank you for your quotation. I appreciate the quality of your products, but fifty dollars per unit is a little higher than our budget. If we order two hundred units instead of one hundred, could you offer a discount? Could we meet halfway at forty-five dollars per unit? ... That sounds reasonable. Let\'s put it in writing and confirm by email.'
  },
  { id: 14, icon: '🛎️', title: 'Phàn nàn & xử lý phàn nàn', level: 'B1', context: 'Bạn là khách hàng hoặc nhân viên tiếp nhận khiếu nại.', tip: 'Khi phàn nàn: nêu vấn đề + bằng chứng + yêu cầu cụ thể. Khi xử lý: lắng nghe, xin lỗi, đưa giải pháp và thời hạn.',
    phrases: [
      ['I\'m afraid there seems to be a problem with my order.', 'Tôi e rằng có vấn đề với đơn hàng của tôi.'],
      ['The package arrived damaged, and two items are missing.', 'Kiện hàng đến bị hỏng và thiếu hai món.'],
      ['I would like a replacement or a full refund.', 'Tôi muốn được đổi hàng hoặc hoàn tiền toàn bộ.'],
      ['I apologize for the inconvenience. Let me check this for you.', 'Tôi xin lỗi vì sự bất tiện. Để tôi kiểm tra giúp bạn.'],
      ['We will send you a replacement within three business days.', 'Chúng tôi sẽ gửi hàng thay thế trong vòng ba ngày làm việc.'],
      ['Is there anything else I can do to help?', 'Tôi có thể giúp gì thêm cho bạn không?']
    ],
    prompt: 'Bạn nhận được laptop bị trầy xước. Hãy gọi cho bộ phận chăm sóc khách hàng, trình bày vấn đề và yêu cầu đổi máy mới trong 60 giây.',
    sample: 'Hello, this is Huy. I ordered a laptop from your store last week, but when it arrived this morning, there were scratches on the screen. I have photos of the damage. I would like a replacement as soon as possible. Could you arrange a pickup and send me a new laptop within three business days? Thank you.'
  },
  { id: 15, icon: '💻', title: 'Video call với đồng nghiệp nước ngoài', level: 'B1', context: 'Họp trực tuyến qua Zoom/Teams với đối tác nói tiếng Anh.', tip: 'Kiểm tra âm thanh đầu cuộc họp. Nói rõ ràng, tránh nói chồng. Dùng tên người khi phát biểu: "Thanks, Anna. I think..."',
    phrases: [
      ['Can everyone hear me clearly?', 'Mọi người có nghe tôi rõ không?'],
      ['Sorry, you\'re breaking up a little. Could you repeat that?', 'Xin lỗi, tín hiệu hơi chập chờn. Bạn nhắc lại được không?'],
      ['Let me share my screen with you.', 'Để tôi chia sẻ màn hình với các bạn.'],
      ['I think we should discuss this point in more detail.', 'Tôi nghĩ chúng ta nên thảo luận điểm này kỹ hơn.'],
      ['Could we take this discussion offline?', 'Chúng ta có thể trao đổi riêng phần này sau được không?'],
      ['Thanks, everyone. Let\'s follow up by email.', 'Cảm ơn mọi người. Hãy trao đổi tiếp qua email nhé.']
    ],
    prompt: 'Bắt đầu cuộc họp video 60 giây: chào, kiểm tra âm thanh, giới thiệu nội dung hôm nay và mời một đồng nghiệp phát biểu.',
    sample: 'Good morning, everyone. Can you hear me clearly? Great. Thank you all for joining today\'s call. Our agenda has two main points: first, the project timeline, and second, the budget for next quarter. Let me share my screen. ... Anna, would you like to start with the timeline update?'
  },
  { id: 16, icon: '✈️', title: 'Du lịch công tác: sân bay, khách sạn, taxi', level: 'A2', context: 'Đi công tác nước ngoài hoặc đón đối tác ở sân bay.', tip: 'Chuẩn bị sẵn câu hỏi về cổng ra, hành lý, giờ bay. Hỏi lại nếu không chắc.',
    phrases: [
      ['Excuse me, where is the check-in counter for Flight 482?', 'Xin lỗi, quầy làm thủ tục cho chuyến 482 ở đâu?'],
      ['I have one carry-on bag and one suitcase to check.', 'Tôi có một túi xách tay và một vali cần ký gửi.'],
      ['Is the flight delayed?', 'Chuyến bay có bị hoãn không?'],
      ['I have a reservation under the name Huy Pham.', 'Tôi có đặt phòng dưới tên Huy Pham.'],
      ['Could I have a receipt, please?', 'Cho tôi xin hóa đơn được không?'],
      ['How long does it take to get to the city center?', 'Mất bao lâu để đến trung tâm thành phố?']
    ],
    prompt: 'Bạn vừa xuống sân bay, cần hỏi đường ra băng chuyền hành lý, đổi tiền và bắt taxi đến khách sạn (60 giây).',
    sample: 'Excuse me, where can I find the baggage claim area for Flight 482? ... Thank you. And is there a currency exchange office nearby? ... Great. Could you tell me how long it takes to get to the Grand Palace Hotel by taxi? ... Thank you very much.'
  },
  { id: 17, icon: '🍽️', title: 'Nhà hàng: gọi món & thanh toán', level: 'A2', context: 'Ăn tối với đồng nghiệp hoặc đối tác sau giờ làm.', tip: 'Học thuộc vài câu gọi món và hỏi thành phần. "Could I have...?" lịch sự hơn "I want...".',
    phrases: [
      ['Could we have a table for two, please?', 'Cho chúng tôi bàn hai người được không?'],
      ['Could I see the menu, please?', 'Cho tôi xem thực đơn được không?'],
      ['I\'ll have the grilled chicken, please.', 'Cho tôi món gà nướng nhé.'],
      ['Does this dish contain nuts?', 'Món này có hạt không?'],
      ['Could we have the bill, please?', 'Cho chúng tôi xin hóa đơn được không?'],
      ['Can we pay by card?', 'Chúng tôi có thể trả bằng thẻ không?']
    ],
    prompt: 'Bạn và đồng nghiệp vào nhà hàng. Hãy xin bàn, gọi món, hỏi về món chay và gọi thanh toán (60 giây).',
    sample: 'Good evening. Could we have a table for two, please? ... Thank you. Could I see the menu? I\'ll have the grilled chicken, please. My colleague doesn\'t eat meat—does the pasta contain any meat? ... Great, she\'ll have the vegetarian pasta. ... Everything was delicious. Could we have the bill, please? Can we pay by card?'
  },
  { id: 18, icon: '🛍️', title: 'Mua sắm & hỏi giá', level: 'A2', context: 'Mua quà, đồ dùng văn phòng hoặc quần áo ở nước ngoài.', tip: 'Hỏi size, màu, giá, giảm giá và chính sách đổi trả.',
    phrases: [
      ['How much is this?', 'Cái này giá bao nhiêu?'],
      ['Do you have this in a larger size?', 'Cái này có cỡ lớn hơn không?'],
      ['Can I try this on?', 'Tôi có thể thử cái này không?'],
      ['Is this on sale?', 'Cái này có đang giảm giá không?'],
      ['Do you accept credit cards?', 'Ở đây có nhận thẻ tín dụng không?'],
      ['Could I have a refund if it doesn\'t fit?', 'Tôi có thể hoàn tiền nếu không vừa không?']
    ],
    prompt: 'Bạn muốn mua một chiếc áo sơ mi tặng đồng nghiệp nhưng không chắc size. Hãy hỏi nhân viên bán hàng (45–60 giây).',
    sample: 'Excuse me, how much is this blue shirt? ... Do you have it in a medium size? ... Can I try this on? ... It fits well. Is it on sale? ... Great. Do you accept credit cards? And could I get a refund if my friend doesn\'t like it?'
  },
  { id: 19, icon: '🧑‍💼', title: 'Phỏng vấn xin việc: giới thiệu & trả lời câu hỏi', level: 'B1', context: 'Phỏng vấn xin việc hoặc đánh giá thăng chức.', tip: 'Dùng phương pháp STAR cho câu hỏi hành vi: Situation – Task – Action – Result. Ngắn gọn, tích cực, có ví dụ.',
    phrases: [
      ['Thank you for the opportunity to meet with you today.', 'Cảm ơn cơ hội được gặp ông/bà hôm nay.'],
      ['I have five years of experience in logistics.', 'Tôi có năm năm kinh nghiệm trong lĩnh vực logistics.'],
      ['My greatest strength is solving problems under pressure.', 'Điểm mạnh nhất của tôi là giải quyết vấn đề dưới áp lực.'],
      ['In my previous job, I reduced delivery times by 15 percent.', 'Ở công việc trước, tôi đã giảm thời gian giao hàng 15%.'],
      ['I\'m looking for a role where I can grow professionally.', 'Tôi đang tìm một vị trí nơi tôi có thể phát triển nghề nghiệp.'],
      ['Do you have any questions for me?', 'Ông/bà có câu hỏi nào cho tôi không?']
    ],
    prompt: 'Trả lời câu hỏi phỏng vấn "Tell me about yourself" và "What is your greatest strength?" trong 60–75 giây.',
    sample: 'Thank you for having me today. I have five years of experience in logistics at a manufacturing company. My main responsibility is coordinating shipments and working with suppliers. My greatest strength is solving problems under pressure. For example, when a supplier delayed a delivery last year, I found a new carrier and reduced the delay to only one day. I\'m now looking for a role where I can develop my management skills.'
  },
  { id: 20, icon: '🚀', title: 'Nói về kế hoạch & mục tiêu', level: 'B1', context: 'Trao đổi với quản lý về mục tiêu nghề nghiệp hoặc học tập.', tip: 'Dùng be going to / plan to / hope to / would like to. Nêu mục tiêu cụ thể và hành động.',
    phrases: [
      ['My goal is to score over 800 on the TOEIC test.', 'Mục tiêu của tôi là đạt trên 800 điểm TOEIC.'],
      ['I plan to study English for one hour every evening.', 'Tôi dự định học tiếng Anh một giờ mỗi tối.'],
      ['I\'m going to take the test at the end of March.', 'Tôi sẽ thi vào cuối tháng Ba.'],
      ['I hope to get a promotion next year.', 'Tôi hy vọng được thăng chức vào năm tới.'],
      ['I would like to improve my communication skills.', 'Tôi muốn cải thiện kỹ năng giao tiếp của mình.'],
      ['What are your plans for next quarter?', 'Kế hoạch quý tới của bạn là gì?']
    ],
    prompt: 'Nói về mục tiêu 3 tháng tới của bạn: mục tiêu TOEIC, kế hoạch học mỗi ngày và lý do bạn muốn cải thiện tiếng Anh (60 giây).',
    sample: 'My main goal is to score over 800 on the TOEIC test by the end of March. To achieve this, I plan to study for about eighty minutes every evening after work. I also listen to English during my breaks at work. I would like to improve my communication skills because I sometimes need to speak English with foreign partners. I believe that if I practice every day, I can reach my goal.'
  },
  { id: 21, icon: '🛠️', title: 'Mô tả sự cố & yêu cầu hỗ trợ kỹ thuật', level: 'B1', context: 'Máy tính lỗi, phần mềm treo hoặc thiết bị không hoạt động.', tip: 'Mô tả: hiện tượng – khi nào – đã thử gì – yêu cầu hỗ trợ. Cung cấp mã lỗi nếu có.',
    phrases: [
      ['The printer keeps showing an error message on the screen.', 'Máy in cứ hiện thông báo lỗi trên màn hình.'],
      ['It stopped working after the latest update.', 'Nó ngừng hoạt động sau bản cập nhật mới nhất.'],
      ['I have already tried restarting the computer.', 'Tôi đã thử khởi động lại máy tính rồi.'],
      ['Could you take a look at it when you have time?', 'Bạn có thể xem giúp khi có thời gian không?'],
      ['How long will it take to fix the problem?', 'Mất bao lâu để sửa lỗi này?'],
      ['Please let me know if you need more details.', 'Vui lòng cho tôi biết nếu bạn cần thêm thông tin.']
    ],
    prompt: 'Gọi cho bộ phận IT: máy tính của bạn không kết nối được mạng từ sáng nay, đã thử khởi động lại. Mô tả và yêu cầu hỗ trợ (60 giây).',
    sample: 'Hi, this is Huy from the accounting department. My computer hasn\'t been able to connect to the office network since this morning. It keeps showing a "network not found" message. I have already tried restarting the computer, but it didn\'t help. Could you take a look at it when you have time? Please let me know if you need more details.'
  },
  { id: 22, icon: '🗺️', title: 'Hỏi đường & chỉ đường', level: 'A2', context: 'Tìm đường đến văn phòng đối tác, nhà hàng hoặc khách sạn.', tip: 'Học các cụm: go straight, turn left/right, take the second turning, it\'s next to/opposite/across from.',
    phrases: [
      ['Excuse me, how do I get to the nearest subway station?', 'Xin lỗi, làm sao để đến ga tàu điện ngầm gần nhất?'],
      ['Is it within walking distance?', 'Có đi bộ tới được không?'],
      ['Go straight for two blocks and turn left.', 'Đi thẳng hai dãy nhà rồi rẽ trái.'],
      ['It\'s on your right, next to the bank.', 'Nó ở bên phải, cạnh ngân hàng.'],
      ['It\'s across from the post office.', 'Nó ở đối diện bưu điện.'],
      ['Thank you for your help. Have a nice day!', 'Cảm ơn đã giúp đỡ. Chúc một ngày tốt lành!']
    ],
    prompt: 'Bạn lạc đường ở thành phố lạ, hãy hỏi người đi đường đường đến khách sạn của bạn và nhắc lại chỉ dẫn để xác nhận (60 giây).',
    sample: 'Excuse me, could you tell me how to get to the Grand Palace Hotel? ... Go straight for two blocks and turn left at the traffic light? ... And it\'s on my right, next to a coffee shop. Is it within walking distance? ... About ten minutes. Thank you so much for your help!'
  },
  { id: 23, icon: '🏥', title: 'Sức khỏe, nghỉ phép & xin phép', level: 'A2', context: 'Bạn ốm cần nghỉ làm hoặc xin về sớm.', tip: 'Thông báo ngắn gọn, nói rõ thời gian nghỉ và cách liên lạc.',
    phrases: [
      ['I\'m afraid I won\'t be able to come to work today.', 'Tôi e rằng hôm nay tôi không thể đến làm được.'],
      ['I\'m not feeling well. I think I have a cold.', 'Tôi thấy không khỏe. Tôi nghĩ mình bị cảm.'],
      ['I\'d like to take a day off tomorrow, if possible.', 'Tôi muốn xin nghỉ một ngày vào mai, nếu có thể.'],
      ['I\'ll send you a doctor\'s note later today.', 'Chiều nay tôi sẽ gửi giấy của bác sĩ.'],
      ['I can still check my email in the afternoon.', 'Chiều nay tôi vẫn có thể kiểm tra email.'],
      ['Could I leave early today? I have a doctor\'s appointment.', 'Hôm nay tôi có thể về sớm không? Tôi có hẹn bác sĩ.']
    ],
    prompt: 'Gọi cho quản lý xin nghỉ ốm một ngày, cho biết công việc đang làm và người bàn giao (45–60 giây).',
    sample: 'Good morning, Mr. Brown. I\'m afraid I won\'t be able to come to work today. I\'m not feeling well—I think I have a bad cold. I\'ll send you a doctor\'s note later today. I have already asked Anna to handle the customer emails, and I can still check my messages this afternoon. I\'m sorry for the inconvenience.'
  },
  { id: 24, icon: '🤗', title: 'Kết thúc cuộc trò chuyện & giữ liên lạc', level: 'A2', context: 'Kết thúc cuộc họp, buổi gặp hoặc email.', tip: 'Tóm tắt ngắn gọn, cảm ơn, nói bước tiếp theo và lời chúc.',
    phrases: [
      ['It was great talking to you. Let\'s keep in touch.', 'Rất vui được nói chuyện với bạn. Hãy giữ liên lạc nhé.'],
      ['Thanks for your time today. I really appreciate it.', 'Cảm ơn thời gian của bạn hôm nay. Tôi rất trân trọng điều đó.'],
      ['I\'ll send you the details by email this afternoon.', 'Chiều nay tôi sẽ gửi bạn chi tiết qua email.'],
      ['Let\'s touch base again next week.', 'Tuần tới chúng ta trao đổi lại nhé.'],
      ['Feel free to contact me if you have any questions.', 'Cứ liên hệ với tôi nếu bạn có câu hỏi nào.'],
      ['Take care and have a wonderful weekend!', 'Giữ gìn sức khỏe và chúc cuối tuần vui vẻ!']
    ],
    prompt: 'Kết thúc cuộc họp với đối tác: tóm tắt việc cần làm, cảm ơn và hẹn liên hệ lại (45–60 giây).',
    sample: 'Thank you for your time today, Mr. Chen. It was great talking to you. Just to summarize, I\'ll send you the updated quotation by email this afternoon, and we\'ll touch base again next week to confirm the delivery date. Feel free to contact me if you have any questions. Take care and have a wonderful day!'
  }
];

TD.writingTasks = [
  { id: 1, week: 1, type: 'Email', title: 'Email xác nhận cuộc họp', prompt: 'Viết email ngắn (60–90 từ) gửi đồng nghiệp xác nhận cuộc họp lúc 10 giờ sáng thứ Năm, nêu rõ địa điểm (phòng họp 2A) và đề nghị họ mang theo báo cáo tháng.', minWords: 60,
    outline: ['Subject: Confirming our meeting on Thursday', 'Dear ...,', 'Mục đích: xác nhận thời gian + địa điểm', 'Đề nghị: mang báo cáo tháng', 'Kết: cảm ơn + hẹn gặp'],
    sample: 'Subject: Confirming our meeting on Thursday\n\nDear Anna,\n\nI am writing to confirm our meeting on Thursday at 10 a.m. in Meeting Room 2A. Please bring the monthly sales report so that we can review the figures together. If you have any questions, feel free to let me know.\n\nI look forward to seeing you on Thursday.\n\nBest regards,\nHuy' },
  { id: 2, week: 2, type: 'Email', title: 'Email hỏi thông tin sản phẩm', prompt: 'Viết email (60–90 từ) gửi nhà cung cấp hỏi giá và thời gian giao hàng của 50 chiếc ghế văn phòng, đề nghị phản hồi trước thứ Sáu.', minWords: 60,
    outline: ['Subject: Inquiry about office chairs', 'Giới thiệu bản thân/công ty', 'Câu hỏi: giá + thời gian giao hàng cho 50 ghế', 'Yêu cầu: phản hồi trước thứ Sáu', 'Cảm ơn'],
    sample: 'Subject: Inquiry about Office Chairs\n\nDear Sir or Madam,\n\nI am writing on behalf of Delta Company to inquire about your office chairs. We are interested in ordering 50 units and would like to know the price per unit and the estimated delivery time. Could you please send us a quotation and reply by Friday?\n\nThank you for your assistance.\n\nBest regards,\nHuy Pham\nDelta Company' },
  { id: 3, week: 3, type: 'Email', title: 'Email xin lỗi vì giao hàng trễ', prompt: 'Viết email (60–90 từ) xin lỗi khách hàng vì đơn hàng bị giao trễ 3 ngày, giải thích do nhà vận chuyển gặp sự cố và hứa giảm 10% cho đơn tiếp theo.', minWords: 60,
    outline: ['Subject: Apology for the delay in your order', 'Cảm ơn đơn hàng + lời xin lỗi', 'Giải thích ngắn gọn', 'Giải pháp: cập nhật ngày giao + giảm 10% đơn sau', 'Kết: xin lỗi lần nữa'],
    sample: 'Subject: Apology for the Delay in Your Order\n\nDear Ms. Carter,\n\nThank you for your order. I am very sorry that your package was delivered three days late. The delay was caused by an unexpected problem with our shipping partner. We have arranged for the remaining items to arrive by Friday and would like to offer you a 10 percent discount on your next order.\n\nWe apologize for the inconvenience.\n\nSincerely,\nCustomer Service Team' },
  { id: 4, week: 4, type: 'Email', title: 'Email đặt lịch hẹn với khách hàng', prompt: 'Viết email (60–90 từ) mời khách hàng gặp mặt để giới thiệu sản phẩm mới, đề xuất hai khung giờ (thứ Ba 2 giờ chiều hoặc thứ Tư 10 giờ sáng) và hỏi xác nhận.', minWords: 60,
    outline: ['Subject: Invitation to see our new product', 'Mục đích: giới thiệu sản phẩm mới', 'Đề xuất 2 khung giờ', 'Đề nghị xác nhận', 'Kết'],
    sample: 'Subject: Invitation to See Our New Product\n\nDear Mr. Lee,\n\nI hope you are doing well. I would like to invite you to a short meeting to introduce our new line of office furniture. Would you be available on Tuesday at 2 p.m. or Wednesday at 10 a.m.? The meeting should take about 30 minutes at your office.\n\nPlease let me know which time works best for you. I look forward to hearing from you.\n\nBest regards,\nHuy Pham' },
  { id: 5, week: 5, type: 'Email', title: 'Email cảm ơn sau phỏng vấn', prompt: 'Viết email (60–90 từ) cảm ơn nhà tuyển dụng sau buổi phỏng vấn, nhắc lại điểm mạnh phù hợp với vị trí và bày tỏ mong muốn được làm việc cùng công ty.', minWords: 60,
    outline: ['Subject: Thank you for the interview', 'Cảm ơn thời gian phỏng vấn', 'Nhắc lại 1 điểm mạnh phù hợp', 'Khẳng định mong muốn', 'Kết'],
    sample: 'Subject: Thank You for the Interview\n\nDear Ms. Nguyen,\n\nThank you for taking the time to meet with me yesterday. I really enjoyed learning more about the Marketing Assistant position and your team. Our discussion confirmed my interest in the role—I am confident that my experience in social media management would allow me to contribute quickly.\n\nPlease let me know if you need any additional information. I look forward to hearing from you.\n\nSincerely,\nHuy Pham' },
  { id: 6, week: 6, type: 'Thông báo', title: 'Thông báo nội bộ về buổi đào tạo', prompt: 'Viết thông báo (70–100 từ) gửi toàn công ty về buổi đào tạo an toàn lao động vào thứ Sáu lúc 2 giờ chiều tại hội trường, bắt buộc tham dự và mang theo thẻ nhân viên.', minWords: 70,
    outline: ['Tiêu đề: NOTICE – Safety Training', 'Thời gian, địa điểm', 'Đối tượng & yêu cầu bắt buộc', 'Mang theo thẻ nhân viên', 'Liên hệ nếu có câu hỏi'],
    sample: 'NOTICE – Safety Training\n\nAll employees are required to attend a safety training session on Friday at 2 p.m. in the main hall. The session will last about 90 minutes and will cover emergency procedures and fire safety.\n\nPlease bring your employee ID card and arrive ten minutes early. If you have any questions, please contact the HR office at extension 204.\n\nThank you for your cooperation.\nHR Department' },
  { id: 7, week: 7, type: 'Email', title: 'Email cập nhật tiến độ dự án', prompt: 'Viết email (70–100 từ) gửi quản lý cập nhật tiến độ dự án: đã hoàn thành 80%, doanh số tăng 12%, chậm tiến độ phần thiết kế do nhà cung cấp và dự kiến hoàn thành thứ Sáu.', minWords: 70,
    outline: ['Subject: Weekly project update', 'Tiến độ tổng quan', 'Số liệu nổi bật', 'Khó khăn + kế hoạch', 'Kết'],
    sample: 'Subject: Weekly Project Update\n\nDear Mr. Brown,\n\nHere is a quick update on our project. We have completed about 80 percent of the work, and online sales have increased by 12 percent this week. Unfortunately, the design part is slightly behind schedule because our supplier delivered the materials late. We expect to finish the remaining work by Friday.\n\nPlease let me know if you have any questions.\n\nBest regards,\nHuy' },
  { id: 8, week: 8, type: 'Tin nhắn', title: 'Tin nhắn xin dời lịch hẹn', prompt: 'Viết tin nhắn ngắn (40–60 từ) gửi khách hàng xin dời cuộc hẹn từ 3 giờ chiều thứ Năm sang 10 giờ sáng thứ Sáu vì lý do cá nhân, đề nghị xác nhận lại.', minWords: 40,
    outline: ['Chào + xin lỗi vì thay đổi', 'Lý do ngắn gọn', 'Đề xuất giờ mới', 'Nhờ xác nhận'],
    sample: 'Hi Mr. Chen, I\'m sorry for the short notice, but could we move our meeting from Thursday at 3 p.m. to Friday at 10 a.m.? I have a personal matter to take care of on Thursday afternoon. Please let me know if Friday works for you. Thank you!' },
  { id: 9, week: 9, type: 'Email', title: 'Email phản hồi khiếu nại khách hàng', prompt: 'Viết email (70–100 từ) phản hồi khách hàng phàn nàn về sản phẩm bị lỗi: xin lỗi, xác nhận đổi hàng miễn phí trong 3 ngày làm việc và hướng dẫn gửi lại hàng lỗi.', minWords: 70,
    outline: ['Subject: Re: Problem with your order', 'Xin lỗi + ghi nhận vấn đề', 'Giải pháp: đổi hàng trong 3 ngày', 'Hướng dẫn trả hàng lỗi', 'Kết'],
    sample: 'Subject: Re: Problem with Your Order\n\nDear Mr. Davis,\n\nThank you for contacting us, and I am sorry to hear that your coffee maker arrived damaged. We have arranged for a replacement to be sent to you within three business days at no extra cost. A prepaid return label is attached—please use it to send back the damaged item.\n\nWe appreciate your patience and apologize for the inconvenience.\n\nSincerely,\nCustomer Care Team' },
  { id: 10, week: 10, type: 'Email', title: 'Email đề nghị giảm giá', prompt: 'Viết email (70–100 từ) gửi nhà cung cấp đề nghị giảm giá 8% khi đặt 200 sản phẩm thay vì 100, nêu lợi ích hợp tác lâu dài và đề nghị phản hồi trước thứ Tư.', minWords: 70,
    outline: ['Subject: Request for a volume discount', 'Cảm ơn báo giá', 'Đề nghị: 200 sản phẩm, giảm 8%', 'Lợi ích hợp tác lâu dài', 'Hạn phản hồi'],
    sample: 'Subject: Request for a Volume Discount\n\nDear Ms. Lopez,\n\nThank you for your quotation for our recent order. We are very satisfied with the quality of your products and would like to increase our order from 100 to 200 units. Given the larger quantity and our plans for long-term cooperation, could you offer an 8 percent discount on this order? We would appreciate your reply by Wednesday.\n\nBest regards,\nHuy Pham' },
  { id: 11, week: 11, type: 'Email', title: 'Email xác nhận đơn hàng & ngày giao', prompt: 'Viết email (60–90 từ) xác nhận đơn hàng số 5072 gồm 10 bàn đứng, hỏi ngày giao dự kiến và đề nghị giao trước cuối tháng.', minWords: 60,
    outline: ['Subject: Order #5072 – Delivery confirmation', 'Xác nhận đơn hàng', 'Hỏi ngày giao dự kiến', 'Đề nghị giao trước cuối tháng', 'Kết'],
    sample: 'Subject: Order #5072 – Delivery Confirmation\n\nDear Mr. Bradley,\n\nI am writing to confirm our order number 5072 for ten standing desks. Could you please confirm the expected delivery date? Since we need the desks for a new office opening, we would appreciate it if they could be delivered before the end of this month. Please let me know if there is any problem.\n\nThank you,\nHuy Pham' },
  { id: 12, week: 12, type: 'Email', title: 'Email mời tham dự sự kiện', prompt: 'Viết email (70–100 từ) mời đồng nghiệp tham dự buổi chia sẻ kinh nghiệm học TOEIC vào 5 giờ chiều thứ Sáu tại phòng họp lớn, có trà bánh nhẹ và đề nghị xác nhận tham dự trước thứ Năm.', minWords: 70,
    outline: ['Subject: Invitation – TOEIC sharing session', 'Lời mời + mục đích', 'Thời gian, địa điểm', 'Thông tin thêm (trà bánh)', 'Nhờ xác nhận trước thứ Năm'],
    sample: 'Subject: Invitation – TOEIC Sharing Session\n\nDear colleagues,\n\nI would like to invite you to a short sharing session on how to prepare for the TOEIC test in 90 days. It will take place on Friday at 5 p.m. in the main meeting room. We will share study tips, useful apps, and some light refreshments will be served.\n\nPlease confirm your attendance by Thursday so we can prepare enough seats. I hope to see you there!\n\nBest regards,\nHuy' }
];

TD.quotes = [
  ['Mỗi ngày một chút, ba tháng sau bạn sẽ ngạc nhiên vì mình đã đi xa đến đâu.', ''],
  ['Không cần học 3 tiếng mỗi ngày. Chỉ cần 80 phút mỗi tối, đều đặn 90 ngày.', ''],
  ['Điểm số tăng lên nhờ những lỗi sai được sửa, không phải nhờ số đề đã làm.', ''],
  ['Hôm nay mệt? Học 25 phút tối thiểu vẫn tốt hơn bỏ cả ngày.', ''],
  ['Nghe trong lúc làm việc là lợi thế của bạn — hãy tận dụng tai nghe mỗi ngày.', ''],
  ['Đừng học để thi xong. Hãy học để nói được với đồng nghiệp và đối tác.', ''],
  ['Từ vựng gặp lại 5 lần sẽ nhớ lâu hơn từ vựng viết 5 lần.', ''],
  ['Part 7 không cần dịch hết — chỉ cần tìm đúng chỗ chứa đáp án.', ''],
  ['Hãy ghi lại lỗi sai ngay khi làm xong. Sổ lỗi là kho báu của bạn.', ''],
  ['Tiếng Anh là kỹ năng, không phải kỳ thi. Luyện tập mới tiến bộ.', ''],
  ['Hôm nay bạn không cần giỏi hơn người khác, chỉ cần giỏi hơn chính mình hôm qua.', ''],
  ['Đừng chờ có hứng mới học. Bắt đầu học rồi hứng sẽ đến.', ''],
  ['Một buổi tối không mở app là bình thường. Hai buổi mới là thói quen cần sửa.', ''],
  ['800+ không phải giấc mơ — đó là 90 ngày của những quyết định nhỏ lặp lại mỗi tối.', ''],
  ['Học xong hãy tự nói lại 1 phút. Nói ra được mới là hiểu thật.', '']
];

TD.resources = [
  { cat: 'official', tag: 'Chính thức', title: 'ETS – Tài liệu luyện thi TOEIC chính thức (L&R và S&W)', desc: 'Trang Prepare chính thức của ETS: câu hỏi mẫu, bài thi mẫu L&R (kèm PDF đề mẫu đầy đủ) và tài liệu S&W. Dùng cho các Chủ nhật thi thử.', url: 'https://www.ets.org/toeic/test-takers/prepare.html', how: 'Làm đề mẫu vào Chủ nhật các tuần 9–12; bấm giờ đủ 120 phút, không nghỉ giữa chừng. File PDF đề mẫu L&R: ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf' },
  { cat: 'official', tag: 'Chính thức', title: 'ETS – TOEIC Listening & Reading Sample Test (PDF)', desc: 'Đề mẫu L&R đầy đủ do ETS phát hành (PDF, có file nghe kèm theo trong trang Prepare).', url: 'https://www.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf', how: 'In hoặc mở trên máy tính bảng để làm bài thi thử đúng điều kiện phòng thi; ghi điểm L/R riêng để so với mốc 780–810+.' },
  { cat: 'official', tag: 'Chính thức', title: 'IIG Vietnam – Thông tin kỳ thi TOEIC', desc: 'Đơn vị tổ chức thi TOEIC tại Việt Nam: lịch thi, lệ phí, đăng ký và cấu trúc đề.', url: 'https://iigvietnam.com/', how: 'Đăng ký thi thật vào khoảng cuối tháng 3/2027 để có mục tiêu rõ ràng.' },
  { cat: 'official', tag: 'Chính thức', title: 'ETS TOEIC – Trang chuẩn bị thi', desc: 'Thông tin về bài thi, mẹo làm bài và tài nguyên luyện thi chính thức.', url: 'https://www.ets.org/toeic.html', how: 'Đọc phần "Test Takers" để nắm cấu trúc và thang điểm.' },
  { cat: 'listening', tag: 'Nghe', title: 'BBC Learning English – 6 Minute English', desc: 'Hội thoại 6 phút về đời sống, công việc, khoa học; có transcript và từ vựng.', url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', how: 'Nghe trong lúc làm việc (micro-listening). Nghe 2 lần, lần 2 nhìn transcript và ghi 3 cụm từ hay.' },
  { cat: 'listening', tag: 'Nghe', title: 'VOA Learning English', desc: 'Tin tức và câu chuyện bằng tiếng Anh chậm, rõ, có transcript.', url: 'https://learningenglish.voanews.com/', how: 'Mỗi ngày 10–15 phút lúc nghỉ giữa giờ; chọn bài có audio để nghe kèm chữ.' },
  { cat: 'listening', tag: 'Nghe', title: 'TED Talks', desc: 'Bài nói ngắn về công việc, kỹ năng, công nghệ — luyện nghe giọng đa dạng.', url: 'https://www.ted.com/talks', how: 'Mỗi tuần 1 video 5–10 phút có phụ đề; ghi lại 5 từ/cụm từ mới.' },
  { cat: 'listening', tag: 'Nghe', title: 'BBC Learning English – English at Work', desc: 'Series hội thoại công sở theo tình huống: họp, email, điện thoại, thương lượng — có video/audio và transcript. Rất sát mục tiêu giao tiếp công việc.', url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work', how: 'Mỗi tối trước phần Luyện nói 5 phút: xem 1 đoạn, ghi 3 cụm từ rồi dùng chúng trong tình huống tương ứng của app.' },
  { cat: 'listening', tag: 'Nghe', title: 'British Council LearnEnglish – Listening', desc: 'Bài nghe theo trình độ A1–C1 kèm transcript, bài tập và từ vựng (nguồn của Hội đồng Anh).', url: 'https://learnenglish.britishcouncil.org/free-resources/listening', how: 'Chọn level B1/B2 cho các ngày nghe thụ động; nghe 2 lần, lần 2 nhìn transcript và ghi lại cụm từ hay.' },
  { cat: 'listening', tag: 'Nghe', title: 'ELLLO – English Listening Lesson Library Online', desc: 'Hơn 3.000 bài nghe miễn phí với nhiều giọng Anh–Mỹ–Úc–Canada, có transcript và câu hỏi kiểm tra.', url: 'https://www.elllo.org/', how: 'Luyện thêm giọng khác giọng Mỹ (nhất là Anh/Úc) để không bị bỡ ngỡ trong phòng thi thật.' },
  { cat: 'listening', tag: 'Nghe', title: 'Breaking News English – Nghe tin ngắn theo cấp độ', desc: 'Tin tức thế giới viết lại ở nhiều cấp độ (dễ → khó) kèm audio, transcript và bài tập.', url: 'https://breakingnewsenglish.com/', how: 'Mỗi tuần 1 bài level 3–4 trong lúc nghỉ trưa; nghe 1 lần không nhìn chữ, sau đó đọc transcript để soát.' },
  { cat: 'listening', tag: 'Nghe', title: 'YouTube – TOEIC Listening Practice (Part 3 & 4)', desc: 'Video luyện nghe TOEIC Part 3/4 có câu hỏi và transcript.', url: 'https://www.youtube.com/results?search_query=TOEIC+listening+practice+part+3+4+with+answers', how: 'Dùng khi muốn luyện thêm Part 3/4; chọn video có transcript, làm câu hỏi trước khi xem lời giải.' },
  { cat: 'vocab', tag: 'Từ vựng', title: 'Anki – Ứng dụng flashcard lặp lại ngắt quãng', desc: 'Công cụ SRS miễn phí trên máy tính (và app trả phí trên điện thoại).', url: 'https://apps.ankiweb.net/', how: 'Nếu muốn học thêm ngoài app: tạo bộ thẻ 300 từ trong app TOEIC 90 và ôn 10 phút mỗi sáng.' },
  { cat: 'vocab', tag: 'Từ vựng', title: 'Quizlet – Flashcard & trò chơi từ vựng', desc: 'Tạo bộ thẻ, chơi Match/Test để nhớ từ nhanh.', url: 'https://quizlet.com/', how: 'Dùng cho các cụm từ khó nhớ; tự tạo bộ theo chủ đề tuần.' },
  { cat: 'dict', tag: 'Từ điển', title: 'Cambridge Dictionary', desc: 'Từ điển Anh–Việt/Anh–Anh có phát âm, ví dụ và định nghĩa rõ ràng.', url: 'https://dictionary.cambridge.org/', how: 'Tra nghĩa tiếng Anh trước, xem ví dụ, rồi mới xem nghĩa tiếng Việt. Nghe phát âm và nhắc lại.' },
  { cat: 'dict', tag: 'Phát âm', title: 'YouGlish', desc: 'Nghe người thật phát âm một từ/cụm từ trong vô số video YouTube.', url: 'https://youglish.com/', how: 'Khi không chắc cách đọc một từ trong bài nghe, tra YouGlish và nhắc lại 3 lần.' },
  { cat: 'grammar', tag: 'Ngữ pháp', title: 'Test-English – Grammar & Vocabulary', desc: 'Bài tập ngữ pháp theo trình độ, có giải thích đáp án.', url: 'https://test-english.com/grammar-points/', how: 'Khi sai một câu ngữ pháp trong app, tìm chủ đề tương ứng ở đây để luyện thêm 10 câu.' },
  { cat: 'grammar', tag: 'Ngữ pháp', title: 'Exam English – TOEIC Practice', desc: 'Bài luyện TOEIC miễn phí theo từng phần (Listening Part 1–4, Reading Part 5 & 7).', url: 'https://www.examenglish.com/TOEIC/index.php', how: 'Dùng cho các ngày muốn làm thêm Part 5/7 ngoài lộ trình.' },
  { cat: 'speaking', tag: 'Nói & Viết', title: 'Write & Improve (Cambridge)', desc: 'Viết email/đoạn văn tiếng Anh và nhận góp ý tự động.', url: 'https://writeandimprove.com/', how: 'Dùng cho các thử thách viết Chủ nhật; viết xong dán vào để kiểm tra lỗi ngữ pháp.' },
  { cat: 'speaking', tag: 'Nói', title: 'ELSA Speak – Luyện phát âm', desc: 'App luyện phát âm tiếng Anh có chấm điểm (bản miễn phí giới hạn).', url: 'https://elsaspeak.com/', how: 'Mỗi ngày 5 phút luyện các âm khó; ưu tiên từ vựng dùng trong công việc.' },
  { cat: 'books', tag: 'Sách', title: 'Sách nên có (tùy chọn)', desc: '1) ETS TOEIC Listening & Reading Test Prep Plus; 2) Hackers TOEIC Start Listening/Reading; 3) 600 Essential Words for the TOEIC; 4) English Grammar in Use (Murphy).', url: '', how: 'Không bắt buộc mua hết. Ưu tiên 1 bộ đề ETS chính thức + 1 sách từ vựng. App này đã bao gồm lộ trình và bài tập nền tảng.' }
];

TD.examTips = [
  { part: 'Part 1 – Photographs (6 câu)', tips: ['Đọc trước 4 phương án trong lúc chờ audio; gạch chân từ khóa.', 'Cảnh báo: đáp án dùng từ đồng âm nhưng sai nghĩa (bẫy kinh điển).', 'Chọn đáp án mô tả đúng hành động/người/vật; không suy diễn quá xa.'] },
  { part: 'Part 2 – Question-Response (25 câu)', tips: ['Nghe kỹ từ để hỏi đầu câu: Who/What/When/Where/Why/How.', 'Đừng chọn đáp án chỉ vì lặp lại từ trong câu hỏi — đó thường là bẫy.', 'Câu hỏi đuôi, lời đề nghị, lời mời: học cách đáp lại tự nhiên (Sure, That sounds good, I\'d love to...).', 'Nếu bỏ lỡ, chọn đại rồi tập trung câu sau ngay — không để mất nhịp.'] },
  { part: 'Part 3 – Conversations (39 câu)', tips: ['Luôn đọc trước câu hỏi + phương án khi audio đang đọc hướng dẫn.', 'Chú ý từ khóa về nghề nghiệp, nơi chốn, hành động tiếp theo.', 'Câu hỏi suy luận: nghe giọng điệu và các từ như "but", "actually", "however".', 'Tô đáp án ngay khi nghe được; đánh dấu câu chưa chắc để quay lại nếu còn thời gian.'] },
  { part: 'Part 4 – Short Talks (30 câu)', tips: ['Xác định loại bài: thông báo sân bay, quảng cáo, tin nhắn thoại, hướng dẫn...', 'Với câu hỏi số liệu/giờ giấc, ghi nhanh ra giấy nháp khi nghe.', 'Câu hỏi đầu thường hỏi mục đích/đối tượng nghe — lắng nghe câu mở đầu.', 'Cảnh giác với thông tin được sửa lại ("The meeting has been moved from... to...").'] },
  { part: 'Part 5 – Incomplete Sentences (30 câu)', tips: ['Mục tiêu 10–12 phút cho 30 câu (khoảng 20–25 giây/câu).', 'Xác định loại từ cần điền trước khi xem đáp án.', 'Câu khó đánh dấu, quay lại sau — đừng để mất 2 phút cho 1 câu.', 'Học thuộc cụm từ cố định (responsible for, in charge of, look forward to + V-ing...).'] },
  { part: 'Part 6 – Text Completion (16 câu)', tips: ['Đọc nhanh cả đoạn (10–15 giây) để nắm loại văn bản và mạch ý.', 'Mục tiêu 8–10 phút cho 16 câu.', 'Chú ý từ nối, đại từ và thì của câu xung quanh.', 'Câu hỏi thêm câu vào đoạn: chọn câu khớp nghĩa và liên kết với câu trước/sau.'] },
  { part: 'Part 7 – Reading Comprehension (54 câu)', tips: ['Đọc câu hỏi trước, xác định từ khóa, rồi quét bài tìm thông tin.', 'Đoạn đôi/ba: câu hỏi đầu thường hỏi mục đích chung hoặc quan hệ giữa các tài liệu.', 'Phân bổ ~55 phút cho Part 7; bài đơn dễ làm trước, bài khó để sau.', 'Đáp án đúng thường là paraphrase, không phải từ giống y nguyên.', 'Khi hết giờ: tô hết các câu còn trống — không bao giờ để trống đáp án.'] },
  { part: 'Chiến thuật phòng thi', tips: ['Nghe kỹ hướng dẫn đầu giờ; điền đầy đủ thông tin cá nhân.', 'Không bao giờ dừng lại quá lâu ở một câu nghe — mất cả loạt câu sau.', 'Với phần Reading, đặt mục tiêu hoàn thành Part 5 + 6 trước 22–25 phút để còn 50–55 phút cho Part 7.', 'Mang đồng hồ đeo tay (nếu được phép) để tự canh thời gian; không phụ thuộc đồng hồ phòng thi.', 'Tối hôm trước thi: ngủ đủ 7–8 tiếng, không học bài mới sau 21 giờ.'] }
];

TD.methods = [
  { icon: '🔁', title: 'Lặp lại ngắt quãng (Spaced Repetition)', desc: 'Ôn từ vựng đúng lúc sắp quên: sau 1 ngày, 3 ngày, 7 ngày, 14 ngày. App tự tính lịch ôn trong tab Từ vựng.', steps: ['Học 10 từ mới mỗi tối', 'Mở tab Từ vựng, ôn các từ "đến hạn"', 'Tự chấm: Quên / Khó / Được / Dễ'] },
  { icon: '🎧', title: 'Shadowing – Nói đuổi theo audio', desc: 'Nghe 1 câu, tạm dừng và nhắc lại thật giống ngữ điệu, trọng âm. Vừa luyện nghe vừa luyện nói.', steps: ['Nghe cả bài 1 lần', 'Nghe từng câu, nhắc lại to', 'Bấm 🎤 Nói cạnh từng cụm từ để app chấm độ khớp (từ đúng màu xanh, từ sai màu đỏ)', 'Ghi âm và so sánh với bản gốc', 'Mỗi ngày 5–10 phút là đủ'] },
  { icon: '🧪', title: 'Tự chấm nói & viết trong app (có kiểm chứng)', desc: 'App dùng nhận diện giọng nói của trình duyệt để chấm nói và bộ tiêu chí 4 mục để chấm viết — giống cách các app như ELSA, Cake hay Write & Improve phản hồi tức thì. Điểm chỉ là hướng dẫn luyện tập, không phải điểm thi thật.', steps: ['Nói từng cụm từ mẫu: xem từ nào bị nghe nhầm (đỏ) rồi nói lại chậm & rõ hơn', 'Nói tự do 45–60 giây theo đề: app chấm Trôi chảy (từ/phút) · Ý chính (từ khóa) · Thời lượng', 'Sửa lại chữ trong ô “Bản ghi lời bạn nói” nếu trình duyệt nghe nhầm rồi bấm Chấm điểm lại', 'Viết email/thông báo: xem 4 thanh Nội dung · Bố cục · Ngôn ngữ · Trình bày và sửa các gợi ý màu đỏ', 'Luôn nghe lại bản ghi âm của mình để tự đánh giá ngữ điệu — máy không chấm được âm sắc/trọng âm từng âm tiết'] },
  { icon: '✍️', title: 'Dictation – Nghe chép chính tả', desc: 'Nghe từng câu và viết lại. Phát hiện lỗi nối âm, trọng âm, từ dễ nghe nhầm (13/30, 15/50...).', steps: ['Nghe 1 câu 2 lần', 'Viết lại bằng tiếng Anh', 'Đối chiếu transcript', 'Ghi lại từ nghe sai vào sổ lỗi'] },
  { icon: '📓', title: 'Sổ lỗi (Error Log)', desc: 'Mỗi lỗi sai là một điểm cộng nếu bạn ghi lại và ôn đúng cách. Đây là cách nhanh nhất để tăng từ 670 lên 800+.', steps: ['Ghi câu hỏi + đáp án đúng + lý do sai', 'Gắn nhãn (word form, tense, Part 7...)', 'Mỗi Chủ nhật đọc lại toàn bộ lỗi tuần', 'Làm lại các câu hay sai'] },
  { icon: '⏱️', title: 'Pomodoro 25/5 cho buổi tối', desc: 'Buổi 80 phút = 3 hiệp 25 phút, nghỉ 5 phút giữa hiệp. Giữ não tỉnh táo, tránh lướt điện thoại.', steps: ['25 phút tập trung tuyệt đối', '5 phút đứng dậy, uống nước, không màn hình', 'Hết 3 hiệp thì kết thúc, đi ngủ'] },
  { icon: '🗣️', title: 'Active Recall – Tự nhớ trước khi xem đáp án', desc: 'Đừng đọc lại cho quen mắt. Hãy tự hỏi: "Từ này nghĩa là gì? Câu này cần loại từ nào?" trước khi mở đáp án.', steps: ['Che nghĩa tiếng Việt, đoán nghĩa', 'Tự đặt 1 câu với từ mới', 'Làm quiz không nhìn ghi chú', 'Giải thích lại cho chính mình'] },
  { icon: '🎯', title: 'Học theo 80/20 cho TOEIC', desc: 'Tập trung vào phần chiếm nhiều điểm và dễ tăng nhất: Part 3/4 (nghe hiểu), Part 5 (ngữ pháp từ vựng), Part 7 (đọc nhanh).', steps: ['Mỗi ngày đều có 1 phần nghe + 1 phần đọc', 'Chủ nhật đo lại bằng mini test', 'Dồn thời gian vào phần yếu nhất theo sổ lỗi'] },
  { icon: '😴', title: 'Ngủ đủ & giữ sức', desc: 'Não ghi nhớ từ vựng trong lúc ngủ. Học đến 23:20 rồi dừng, không thức quá 23:45.', steps: ['22:00 bắt đầu, 23:20 kết thúc', 'Không caffeine sau 20:00', 'Ngày quá mệt: chỉ cần 25 phút tối thiểu'] }
];

/* --------------------------------------------------------------------------
   Tiêu chí chấm nói tự do (theo tình huống) — dùng cho phần nhận diện giọng nói.
   Mỗi keyTerm là 1 từ/cụm từ, hoặc 1 mảng các cách diễn đạt tương đương (chỉ cần đúng 1).
   minSec: thời lượng tối thiểu nên nói (giây).
   -------------------------------------------------------------------------- */
TD.speakRubrics = {
  1: { minSec: 45, keyTerms: [['good morning', 'hi', 'hello', 'morning'], ['weekend', 'holiday'], ['how was', 'how are you', 'did you have'], ['great', 'good', 'nice', 'fun', 'relaxing', 'fine'], ['family', 'friends', 'movie', 'home', 'travel', 'restaurant', 'relax'], ['see you', 'have a great day', 'take care', 'goodbye', 'later']] },
  2: { minSec: 60, keyTerms: [['hello', 'hi', 'good morning'], ['my name', 'i am'], ['work', 'engineer', 'company', 'department', 'position'], ['responsible', 'responsibility', 'project', 'manage', 'quality'], ['learning english', 'toeic', 'english', 'goal', 'communicate'], ['foreign partners', 'higher', 'improve', 'future']] },
  3: { minSec: 45, keyTerms: [['hi', 'hello', 'tom'], ['could you', 'would you', 'do you have a minute', 'i was wondering', 'can you'], ['check', 'look at', 'review'], ['figures', 'report', 'numbers', 'data'], ['meeting', 'three', '3', 'afternoon'], ['thanks', 'thank you', 'appreciate', 'great help'], ['mistake', 'make sure', 'before']] },
  4: { minSec: 45, keyTerms: [['sorry', 'apologize'], ['wrong version', 'old file', 'mistake', 'confusion', 'old version'], ['report', 'file', 'attached'], ['send', 'resend'], ['right away', 'within ten minutes', 'today', '4', 'four', 'by 4', 'before 4'], ['thank you', 'appreciate', 'patience']] },
  5: { minSec: 45, keyTerms: [['sorry', 'excuse me'], ['say that again', 'repeat', 'catch that', 'again'], ['slowly', 'slower', 'more slowly'], ['spell'], ['confirm', 'just to confirm', 'so the'], ['email', 'address', 'linh', 'brightwave']] },
  6: { minSec: 60, keyTerms: [['opinion', 'point', 'agree', 'i think'], ['advertising', 'ad budget', 'budget', 'campaign'], ['however', 'but', 'although'], ['consider', 'limited', 'cost', 'quarter'], ['smaller', 'start', 'maybe', 'suggest', 'propose', 'instead'], ['what do you think', 'results', 'measure']] },
  7: { minSec: 60, keyTerms: [['just to make sure', 'clarify', 'confirm', 'mean'], ['slides', 'slide'], ['wednesday', 'deadline'], ['how many', 'ten', '10', 'number'], ['who', 'review', 'approve'], ['summary', 'email', 'send']] },
  8: { minSec: 45, keyTerms: [['hello', 'this is', 'huy'], ['calling', 'call'], ['confirm', 'appointment'], ['tomorrow', 'two', '2', 'afternoon'], ['call me back', 'call back', 'phone', '555', 'number'], ['thank you', 'have a nice day', 'before five', '5']] },
  9: { minSec: 60, keyTerms: [['dear', 'hello'], ['confirm', 'order', '5072'], ['standing desks', 'ten', '10', 'desks'], ['delivery', 'deliver', 'expected'], ['end of this month', 'before', 'friday', 'reply'], ['thank you', 'regards', 'appreciate']] },
  10: { minSec: 45, keyTerms: [['another appointment', 'busy', "can't", 'cannot', 'afraid'], ['friday', 'reschedule', 'move'], ['nine', 'two', '9:30', '2', 'morning', 'afternoon'], ['works for me', 'works for you', 'great', 'sounds good'], ['calendar', 'invitation', 'send'], ['thank you', 'thanks']] },
  11: { minSec: 60, keyTerms: [['good morning', 'hello', 'everyone'], ['today', 'like to', 'share', 'talk'], ['first', 'second'], ['learned', 'learn', 'words', 'vocabulary'], ['listening', 'reading'], ['however', 'but', 'difficult', 'weakest', 'challenge'], ['next month', 'plan', 'practice', 'mock', 'improve', 'spend'], ['thank you', 'questions', 'sum up', 'conclusion']] },
  12: { minSec: 60, keyTerms: [['morning', 'hello', 'hi', 'update'], ['completed', 'complete', '80', 'percent'], ['sales', 'rose', 'increased', '12', 'percent'], ['behind schedule', 'delay', 'supplier', 'design'], ['finish', 'friday', 'expect', 'plan'], ['questions', 'thank you']] },
  13: { minSec: 60, keyTerms: [['fifty', '50', 'price', 'unit', 'higher than our budget'], ['quality', 'appreciate', 'thank'], ['large quantity', 'larger quantity', 'two hundred', '200', 'hundred', 'instead of'], ['discount', 'offer', 'reduce'], ['meet halfway', 'forty five', '45', 'reasonable', 'sounds'], ['put it in writing', 'confirm', 'email']] },
  14: { minSec: 60, keyTerms: [['hello', 'this is', 'huy'], ['laptop', 'ordered', 'store', 'last week'], ['scratches', 'scratched', 'damaged', 'screen', 'photos'], ['replacement', 'replace', 'new laptop', 'exchange'], ['pickup', 'send', 'within three business days', 'as soon as possible'], ['thank you', 'appreciate']] },
  15: { minSec: 60, keyTerms: [['good morning', 'hello', 'everyone', 'hi'], ['hear me', 'can you hear'], ['agenda', 'today', 'points'], ['timeline', 'project'], ['budget', 'quarter'], ['share my screen', 'share'], ['anna', 'start', 'would you like', 'update']] },
  16: { minSec: 60, keyTerms: [['excuse me', 'where', 'could you'], ['baggage claim', 'baggage', 'luggage', 'flight 482', '482'], ['currency exchange', 'exchange', 'money'], ['taxi', 'how long', 'get to'], ['grand palace hotel', 'hotel', 'city center'], ['thank you', 'much']] },
  17: { minSec: 60, keyTerms: [['table for two', 'table'], ['menu'], ['grilled chicken', 'chicken', 'pasta', 'vegetarian', 'order', 'have the'], ['nuts', 'meat', 'contain', 'vegetarian'], ['bill', 'check'], ['card', 'pay', 'cash']] },
  18: { minSec: 45, keyTerms: [['how much', 'price', 'cost'], ['blue shirt', 'shirt'], ['medium', 'size', 'larger', 'smaller'], ['try this on', 'try on'], ['sale', 'discount'], ['credit card', 'card', 'pay'], ['refund', 'return', "doesn't fit", 'fit'], ['thank you']] },
  19: { minSec: 60, keyTerms: [['thank you', 'opportunity', 'having me'], ['five years', 'years', 'experience'], ['logistics', 'manufacturing', 'company'], ['responsibility', 'coordinating', 'shipments', 'suppliers'], ['strength', 'pressure', 'solve', 'solving'], ['example', 'supplier', 'delayed', 'new carrier', 'reduced'], ['role', 'grow', 'develop', 'management']] },
  20: { minSec: 60, keyTerms: [['goal', 'score', 'over 800', '800', 'toeic'], ['march', 'end of march'], ['plan', 'study', 'eighty', 'minutes', 'evening'], ['listen', 'breaks', 'work'], ['communication', 'speak', 'foreign partners'], ['practice', 'every day', 'believe', 'achieve']] },
  21: { minSec: 60, keyTerms: [['this is', 'huy', 'accounting', 'hi'], ['computer', 'network', 'connect', 'connection'], ['this morning', 'since'], ['error', 'message', 'network not found'], ['restart', 'restarted', 'tried'], ['look at', 'fix', 'support', 'time'], ['details', 'let me know', 'thank you']] },
  22: { minSec: 60, keyTerms: [['excuse me', 'could you tell me', 'how'], ['grand palace hotel', 'hotel', 'nearest', 'subway'], ['go straight', 'straight', 'turn left', 'turn right', 'blocks'], ['traffic light', 'right', 'left', 'next to', 'across'], ['walking distance', 'walk', 'ten minutes', 'minutes'], ['thank you', 'much', 'help']] },
  23: { minSec: 45, keyTerms: [['good morning', 'hello', 'mr', 'manager'], ['afraid', "won't be able", "can't", 'not able'], ['not feeling well', 'sick', 'cold', 'ill'], ['doctor', 'note', 'appointment'], ['asked anna', 'anna', 'handle', 'emails', 'messages', 'afternoon'], ['sorry', 'inconvenience', 'thank you']] },
  24: { minSec: 45, keyTerms: [['thank you', 'thanks', 'time'], ['great talking', 'summarize', 'sum up'], ['send', 'updated quotation', 'email', 'this afternoon'], ['touch base', 'next week', 'contact', 'confirm'], ['feel free', 'questions', 'contact me'], ['take care', 'wonderful', 'have a']] }
};

/* --------------------------------------------------------------------------
   Tiêu chí chấm viết tự động (theo bài). Mỗi check: { label, any: [regex...] }
   Chỉ cần khớp 1 regex trong `any` (không phân biệt hoa thường).
   -------------------------------------------------------------------------- */
TD.writeRubrics = {
  1: { checks: [
    { label: 'Nêu ngày & giờ: thứ Năm lúc 10 giờ sáng', any: ['thursday[^.\\n]{0,30}10', '10[^.\\n]{0,30}thursday', '10\\s*a\\.?m\\.?'] },
    { label: 'Nêu địa điểm: phòng họp 2A', any: ['\\b2a\\b', 'room\\s*2a'] },
    { label: 'Đề nghị mang theo báo cáo tháng', any: ['report'] },
    { label: 'Nêu mục đích xác nhận cuộc họp', any: ['confirm'] }
  ] },
  2: { checks: [
    { label: 'Đề cập 50 ghế văn phòng', any: ['\\b50\\b', 'fifty'] },
    { label: 'Nói rõ sản phẩm là ghế văn phòng (office chairs)', any: ['chairs?'] },
    { label: 'Hỏi giá / đề nghị báo giá', any: ['price', 'quotation', 'quote', 'cost'] },
    { label: 'Hỏi thời gian giao hàng', any: ['delivery'] },
    { label: 'Đề nghị phản hồi trước thứ Sáu', any: ['friday'] }
  ] },
  3: { checks: [
    { label: 'Xin lỗi vì giao hàng trễ', any: ['apolog', '\\bsorry\\b'] },
    { label: 'Nêu rõ giao trễ 3 ngày', any: ['three days', '3 days'] },
    { label: 'Giải thích do nhà vận chuyển gặp sự cố', any: ['shipping partner', 'shipping company', 'carrier', 'shipping', 'transporter', 'delivery partner', 'courier'] },
    { label: 'Đưa giải pháp / ngày giao mới', any: ['friday', 'remaining items', 'arrive', 'deliver'] },
    { label: 'Giảm 10% cho đơn tiếp theo', any: ['10\\s*(percent|%)', 'ten percent'] }
  ] },
  4: { checks: [
    { label: 'Nêu mục đích: giới thiệu sản phẩm mới', any: ['new product', 'new line', 'new model', 'new collection'] },
    { label: 'Lựa chọn 1: thứ Ba lúc 2 giờ chiều', any: ['tuesday[^.\\n]{0,25}2', '2[^.\\n]{0,15}tuesday'] },
    { label: 'Lựa chọn 2: thứ Tư lúc 10 giờ sáng', any: ['wednesday[^.\\n]{0,25}10', '10[^.\\n]{0,15}wednesday'] },
    { label: 'Đề nghị khách xác nhận lịch', any: ['confirm', 'let me know which time', 'works best', 'available'] }
  ] },
  5: { checks: [
    { label: 'Cảm ơn buổi phỏng vấn', any: ['thank'] },
    { label: 'Đề cập vị trí / công ty', any: ['position', 'role', 'marketing assistant', 'team', 'company'] },
    { label: 'Nhắc lại điểm mạnh phù hợp', any: ['experience', 'strength', 'skill', 'confident', 'social media', 'ability'] },
    { label: 'Bày tỏ mong muốn được làm việc / đóng góp', any: ['look forward', 'interest in the role', 'would love', 'excited', 'contribute', 'join'] }
  ] },
  6: { checks: [
    { label: 'Chủ đề: đào tạo an toàn lao động', any: ['safety', 'training'] },
    { label: 'Thời gian: thứ Sáu lúc 2 giờ chiều', any: ['friday[^.\\n]{0,25}2', '2\\s*p\\.?m\\.?'] },
    { label: 'Địa điểm: hội trường (main hall)', any: ['main hall', 'auditorium', 'main room'] },
    { label: 'Yêu cầu bắt buộc tham dự', any: ['required', 'must attend', 'mandatory', 'all employees'] },
    { label: 'Mang theo thẻ nhân viên', any: ['id card', 'employee id', 'identification', 'id badge'] }
  ] },
  7: { checks: [
    { label: 'Đã hoàn thành 80% công việc', any: ['\\b80\\b'] },
    { label: 'Doanh số tăng 12%', any: ['12\\s*(percent|%)', 'twelve percent'] },
    { label: 'Phần thiết kế chậm tiến độ', any: ['design'] },
    { label: 'Nguyên nhân: nhà cung cấp giao trễ', any: ['supplier', 'vendor'] },
    { label: 'Dự kiến hoàn thành trước thứ Sáu', any: ['friday'] }
  ] },
  8: { checks: [
    { label: 'Lịch cũ: thứ Năm lúc 3 giờ chiều', any: ['thursday'] },
    { label: 'Lịch mới: thứ Sáu lúc 10 giờ sáng', any: ['friday'] },
    { label: 'Nêu lý do cá nhân', any: ['personal'] },
    { label: 'Xin lỗi vì thay đổi', any: ['sorry', 'apolog'] },
    { label: 'Nhờ khách xác nhận lại', any: ['confirm', 'let me know', 'works for you'] }
  ] },
  9: { checks: [
    { label: 'Xin lỗi & ghi nhận sản phẩm bị lỗi', any: ['sorry', 'apolog'] },
    { label: 'Đổi hàng miễn phí trong 3 ngày làm việc', any: ['three business days', '3 business days'] },
    { label: 'Đề cập hàng thay thế', any: ['replacement', 'replace'] },
    { label: 'Hướng dẫn gửi lại hàng lỗi', any: ['return label', 'prepaid', 'send back', 'return the', 'ship back', 'return it', 'return your'] }
  ] },
  10: { checks: [
    { label: 'Đề nghị giảm 8%', any: ['8\\s*(percent|%)', 'eight percent'] },
    { label: 'Tăng đơn hàng lên 200 sản phẩm', any: ['\\b200\\b'] },
    { label: 'Nêu lợi ích hợp tác lâu dài', any: ['long[- ]term', 'future', 'partnership', 'cooperation'] },
    { label: 'Hạn phản hồi trước thứ Tư', any: ['wednesday'] },
    { label: 'Cảm ơn báo giá / chất lượng sản phẩm', any: ['quotation', 'quality', 'thank'] }
  ] },
  11: { checks: [
    { label: 'Nêu mã đơn hàng 5072', any: ['5072'] },
    { label: 'Xác nhận 10 bàn đứng (standing desks)', any: ['standing desks', 'ten desks', '10 desks'] },
    { label: 'Hỏi / xác nhận ngày giao dự kiến', any: ['delivery date', 'expected delivery', 'delivery'] },
    { label: 'Đề nghị giao trước cuối tháng', any: ['end of (this )?month', 'before the end'] }
  ] },
  12: { checks: [
    { label: 'Mục đích: buổi chia sẻ kinh nghiệm học TOEIC', any: ['toeic', 'sharing session'] },
    { label: 'Thời gian: thứ Sáu lúc 5 giờ chiều', any: ['friday[^.\\n]{0,25}5', '5\\s*p\\.?m\\.?'] },
    { label: 'Địa điểm: phòng họp lớn', any: ['main meeting room', 'main hall', 'large meeting room', 'meeting room'] },
    { label: 'Thông tin thêm: trà bánh nhẹ', any: ['refreshment', 'snack', 'drink', 'tea', 'coffee'] },
    { label: 'Nhờ xác nhận tham dự trước thứ Năm', any: ['confirm[^.\\n]{0,50}thursday', 'thursday[^.\\n]{0,50}confirm'] }
  ] }
};
