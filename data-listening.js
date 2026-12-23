/* TOEIC 90 – Part 2 (20 câu) + 16 bài nghe Part 3/4 kèm câu hỏi, đáp án, giải thích */
window.TD = window.TD || {};
TD.part2 = [
  { id: 'p2-1', q: 'When does the next train to Boston leave?', opts: ['At Gate 6.', 'In about ten minutes.', 'Yes, it was on time.'], a: 1, e: 'Câu hỏi When (khi nào) → trả lời bằng thời gian "In about ten minutes".' },
  { id: 'p2-2', q: 'Could you send me the sales report by Friday?', opts: ['Sure, I\'ll have it ready by Thursday.', 'Yes, I met him last week.', 'It was a great report.'], a: 0, e: 'Yêu cầu "Could you..." → đồng ý và hứa hoàn thành trước hạn.' },
  { id: 'p2-3', q: 'Where did you put the extra chairs?', opts: ['They\'re very comfortable.', 'In the storage room.', 'About twenty of them.'], a: 1, e: 'Where (ở đâu) → trả lời nơi chốn "In the storage room".' },
  { id: 'p2-4', q: 'Who is in charge of the training session?', opts: ['Ms. Alvarez from HR.', 'At two o\'clock.', 'It was very useful.'], a: 0, e: 'Who (ai) → trả lời bằng tên người.' },
  { id: 'p2-5', q: 'Why was the meeting postponed?', opts: ['In the main conference room.', 'Because the manager is out of town.', 'Yes, I\'ll attend it.'], a: 1, e: 'Why (tại sao) → Because + lý do.' },
  { id: 'p2-6', q: 'Have you finished the monthly inventory yet?', opts: ['No, I\'m still working on it.', 'Yes, it was last month.', 'It\'s on the second floor.'], a: 0, e: 'Câu hỏi Yes/No với "yet" → trả lời chưa hoàn thành.' },
  { id: 'p2-7', q: 'How many people attended the workshop?', opts: ['In the main hall.', 'About thirty.', 'It lasted two hours.'], a: 1, e: 'How many (bao nhiêu người) → con số ước lượng.' },
  { id: 'p2-8', q: 'Would you like me to book a hotel for your trip?', opts: ['Yes, that would be great.', 'No, I didn\'t book it.', 'For three nights.'], a: 0, e: 'Lời đề nghị giúp đỡ → nhận lời lịch sự.' },
  { id: 'p2-9', q: 'Where can I pick up my visitor badge?', opts: ['At the reception desk.', 'It\'s a nice badge.', 'Yes, please pick it up.'], a: 0, e: 'Where → nơi chốn "At the reception desk".' },
  { id: 'p2-10', q: 'What time does the pharmacy close on weekends?', opts: ['At 9 p.m.', 'On Main Street.', 'Every Saturday.'], a: 0, e: 'What time (mấy giờ) → trả lời giờ.' },
  { id: 'p2-11', q: 'Did you get a chance to review the contract?', opts: ['Yes, I read it this morning.', 'No, it\'s not a contract.', 'She reviewed the restaurant.'], a: 0, e: 'Yes/No + thông tin thêm hợp lý.' },
  { id: 'p2-12', q: 'How long will the software update take?', opts: ['About an hour.', 'On my computer.', 'Yes, it\'s new.'], a: 0, e: 'How long (bao lâu) → khoảng thời gian.' },
  { id: 'p2-13', q: 'Why don\'t we take a short break?', opts: ['That sounds good.', 'Because we\'re tired.', 'For fifteen minutes.'], a: 0, e: 'Câu gợi ý "Why don\'t we..." → đáp lại bằng sự đồng ý.' },
  { id: 'p2-14', q: 'Who should I contact about the delivery delay?', opts: ['The shipping department.', 'Last Tuesday.', 'It was delivered on time.'], a: 0, e: 'Who → bộ phận/người phụ trách.' },
  { id: 'p2-15', q: 'Is the conference room available at 3 p.m.?', opts: ['No, it\'s already booked.', 'Yes, I\'ll take it.', 'At the hotel.'], a: 0, e: 'Câu hỏi Yes/No về phòng họp → đã được đặt.' },
  { id: 'p2-16', q: 'How do I get to the train station from here?', opts: ['It takes ten minutes by taxi.', 'Yes, I like trains.', 'At 8:15 a.m.'], a: 0, e: 'How (bằng cách nào) → trả lời bằng phương tiện/cách thức; "It takes ten minutes by taxi" cho biết cả phương tiện (by taxi) lẫn thời gian. Hỏi thời lượng thường dùng "How long".' },
  { id: 'p2-17', q: 'You haven\'t sent the invoice yet, have you?', opts: ['No, I\'ll send it right away.', 'Yes, it was very expensive.', 'She paid in cash.'], a: 0, e: 'Câu hỏi đuôi phủ định → xác nhận chưa gửi và hứa gửi ngay.' },
  { id: 'p2-18', q: 'What did you think of the new marketing proposal?', opts: ['I thought it was very creative.', 'Yes, I think so.', 'It\'s on the table.'], a: 0, e: 'What ... think of (đánh giá thế nào) → đưa ra ý kiến.' },
  { id: 'p2-19', q: 'Should we order lunch for the team?', opts: ['Sure, I\'ll call the restaurant.', 'No, it was delicious.', 'We ordered it yesterday.'], a: 0, e: 'Đề xuất "Should we..." → đồng ý và hành động.' },
  { id: 'p2-20', q: 'Where is the nearest post office?', opts: ['It\'s just around the corner.', 'I mailed it yesterday.', 'About ten stamps.'], a: 0, e: 'Where → vị trí "around the corner".' }
];

TD.listening = [
  {
    id: 'l1', part: 3, title: 'Scheduling a meeting', scene: 'Hai đồng nghiệp trao đổi về lịch họp với khách hàng.',
    lines: [
      ['Woman', 'Mark, do you have a minute? I need to move Thursday\'s meeting with the client.'],
      ['Man', 'Sure. What\'s the problem? I thought Thursday at ten worked for everyone.'],
      ['Woman', 'It did, but the client\'s flight was delayed, so she won\'t arrive until Thursday afternoon.'],
      ['Man', 'How about Friday morning instead? The conference room is free after nine.'],
      ['Woman', 'Friday at ten would be perfect. I\'ll send her an email to confirm.']
    ],
    questions: [
      { q: 'Why does the woman want to change the meeting?', opts: ['The conference room is being repaired.', 'The client\'s flight was delayed.', 'The man has another meeting.'], a: 1, e: 'Người phụ nữ nói: "the client\'s flight was delayed".' },
      { q: 'What will the woman probably do next?', opts: ['Call the airline.', 'Book a conference room.', 'Email the client to confirm the new time.'], a: 2, e: 'Cô ấy nói: "I\'ll send her an email to confirm."' }
    ],
    keyVocab: [['move a meeting', 'dời cuộc họp'], ['be delayed', 'bị hoãn/trễ'], ['conference room', 'phòng hội nghị'], ['confirm', 'xác nhận']]
  },
  {
    id: 'l2', part: 3, title: 'A printer problem', scene: 'Nhân viên gọi kỹ thuật viên vì máy in bị lỗi.',
    lines: [
      ['Man', 'Hello, IT support. How can I help you?'],
      ['Woman', 'Hi, this is Lisa from accounting. The printer on the third floor is making a strange noise and won\'t print anything.'],
      ['Man', 'Did you try turning it off and on again?'],
      ['Woman', 'Yes, I did, but the error message is still on the screen.'],
      ['Man', 'All right, I\'ll come up and take a look. If it can\'t be fixed today, I\'ll ask the supplier to replace it.']
    ],
    questions: [
      { q: 'What is the woman\'s problem?', opts: ['She cannot find the accounting office.', 'The printer is not working properly.', 'She received the wrong order.'], a: 1, e: 'Máy in "making a strange noise and won\'t print anything".' },
      { q: 'What does the man say he will do if the printer cannot be fixed?', opts: ['Buy a new ink cartridge.', 'Move it to another floor.', 'Ask the supplier to replace it.'], a: 2, e: 'Anh ấy nói: "I\'ll ask the supplier to replace it."' }
    ],
    keyVocab: [['strange noise', 'tiếng ồn lạ'], ['error message', 'thông báo lỗi'], ['take a look', 'xem xét'], ['supplier', 'nhà cung cấp']]
  },
  {
    id: 'l3', part: 3, title: 'Changing a business trip', scene: 'Một nhân viên gọi đại lý du lịch để đổi vé máy bay.',
    lines: [
      ['Woman', 'Good morning, Sunrise Travel. How may I assist you?'],
      ['Man', 'Hi, I have a ticket to Chicago on Wednesday, but I need to change it to Tuesday evening.'],
      ['Woman', 'Let me check. There is a flight at 7:15 p.m. on Tuesday, but there is a change fee of fifty dollars.'],
      ['Man', 'That\'s fine. My company will cover the fee. Could you also reserve a seat near the exit?'],
      ['Woman', 'Of course. I\'ll send the updated itinerary to your email in a few minutes.']
    ],
    questions: [
      { q: 'What does the man want to do?', opts: ['Cancel his trip to Chicago.', 'Change his flight to Tuesday evening.', 'Book a hotel in Chicago.'], a: 1, e: 'Anh ấy muốn đổi vé sang tối thứ Ba.' },
      { q: 'How will the woman send the updated information?', opts: ['By fax.', 'By text message.', 'By email.'], a: 2, e: 'Cô ấy nói: "I\'ll send the updated itinerary to your email."' }
    ],
    keyVocab: [['change fee', 'phí đổi vé'], ['cover the fee', 'chi trả phí'], ['updated itinerary', 'lịch trình cập nhật'], ['reserve a seat', 'đặt chỗ ngồi']]
  },
  {
    id: 'l4', part: 3, title: 'At the hotel front desk', scene: 'Khách doanh nhân nhận phòng và hỏi về trung tâm dịch vụ doanh nghiệp.',
    lines: [
      ['Man', 'Good evening. I have a reservation under the name David Chen.'],
      ['Woman', 'Welcome, Mr. Chen. Let me see... Yes, a single room for three nights. May I see your passport, please?'],
      ['Man', 'Here you are. By the way, is the business center open early in the morning?'],
      ['Woman', 'Yes, it opens at six. We also have a meeting room on the second floor if you need a quiet place for calls.'],
      ['Man', 'Great. Could I get a wake-up call at seven tomorrow?'],
      ['Woman', 'Certainly. I\'ll make a note of it.']
    ],
    questions: [
      { q: 'What does the woman ask the man for?', opts: ['His credit card.', 'His passport.', 'His room key.'], a: 1, e: 'Cô ấy hỏi: "May I see your passport, please?"' },
      { q: 'What does the man request?', opts: ['A wake-up call at seven.', 'Breakfast in his room.', 'A larger room.'], a: 0, e: 'Anh ấy hỏi: "Could I get a wake-up call at seven tomorrow?"' }
    ],
    keyVocab: [['reservation', 'sự đặt phòng'], ['front desk', 'lễ tân'], ['business center', 'trung tâm dịch vụ doanh nghiệp'], ['wake-up call', 'cuộc gọi đánh thức']]
  },
  {
    id: 'l5', part: 3, title: 'After a job interview', scene: 'Trưởng phòng nhân sự trao đổi với đồng nghiệp về một ứng viên.',
    lines: [
      ['Man', 'So, what did you think of the candidate we interviewed this morning?'],
      ['Woman', 'I was impressed. She has five years of experience in sales and speaks both English and Japanese.'],
      ['Man', 'True, but does she have any experience managing a team?'],
      ['Woman', 'Not much, but she told me she completed a leadership course last year.'],
      ['Man', 'All right. Let\'s invite her for a second interview with the sales director.']
    ],
    questions: [
      { q: 'What are the speakers mainly discussing?', opts: ['A job applicant.', 'A sales conference.', 'A language course.'], a: 0, e: 'Họ đang đánh giá ứng viên phỏng vấn sáng nay.' },
      { q: 'What will they probably do next?', opts: ['Offer the candidate the job immediately.', 'Arrange a second interview.', 'Contact the leadership course provider.'], a: 1, e: 'Người đàn ông nói: "Let\'s invite her for a second interview."' }
    ],
    keyVocab: [['candidate', 'ứng viên'], ['be impressed', 'bị ấn tượng'], ['leadership course', 'khóa học lãnh đạo'], ['second interview', 'phỏng vấn vòng hai']]
  },
  {
    id: 'l6', part: 3, title: 'A customer complaint', scene: 'Khách hàng gọi đến cửa hàng vì nhận được sản phẩm bị lỗi.',
    lines: [
      ['Woman', 'Thank you for calling Hartley Electronics. How can I help you?'],
      ['Man', 'I ordered a laptop last week, but when it arrived, the screen was cracked.'],
      ['Woman', 'I\'m very sorry about that. Do you still have the original packaging and the receipt?'],
      ['Man', 'Yes, I have everything. I\'d like a replacement as soon as possible.'],
      ['Woman', 'Of course. I\'ll arrange a free pickup today and send you a new laptop within two business days.']
    ],
    questions: [
      { q: 'Why is the man calling?', opts: ['To cancel an order.', 'To complain about a damaged laptop.', 'To ask about a job opening.'], a: 1, e: 'Anh ấy nói màn hình laptop bị nứt khi nhận hàng.' },
      { q: 'What does the woman offer to do?', opts: ['Give the man a full refund.', 'Repair the laptop for free.', 'Arrange a pickup and send a replacement.'], a: 2, e: 'Cô ấy sẽ cho người lấy máy và gửi laptop mới trong 2 ngày làm việc.' }
    ],
    keyVocab: [['cracked screen', 'màn hình nứt'], ['original packaging', 'bao bì gốc'], ['replacement', 'hàng thay thế'], ['pickup', 'việc đến lấy hàng']]
  },
  {
    id: 'l7', part: 3, title: 'Safety inspection at the factory', scene: 'Quản lý nhà máy trao đổi với giám sát viên về buổi kiểm tra an toàn.',
    lines: [
      ['Man', 'Ms. Gomez, the safety inspection is scheduled for Friday morning. Are we ready?'],
      ['Woman', 'Almost. All the fire extinguishers have been checked, but some emergency exits are blocked by boxes.'],
      ['Man', 'I\'ll tell the warehouse team to move them this afternoon.'],
      ['Woman', 'Also, please remind everyone to wear their helmets and safety vests on the production floor.'],
      ['Man', 'No problem. I\'ll send a reminder to all staff right now.']
    ],
    questions: [
      { q: 'What problem does Ms. Gomez mention?', opts: ['Some emergency exits are blocked.', 'The fire extinguishers are missing.', 'The inspection was canceled.'], a: 0, e: 'Cô ấy nói một số lối thoát hiểm bị chặn bởi thùng hàng.' },
      { q: 'What will the man do this afternoon?', opts: ['Buy new safety vests.', 'Have the boxes moved.', 'Reschedule the inspection.'], a: 1, e: 'Anh ấy sẽ bảo đội kho dời các thùng hàng.' }
    ],
    keyVocab: [['safety inspection', 'kiểm tra an toàn'], ['fire extinguisher', 'bình chữa cháy'], ['emergency exit', 'lối thoát hiểm'], ['safety vest', 'áo phản quang']]
  },
  {
    id: 'l8', part: 3, title: 'Planning a company dinner', scene: 'Hai nhân viên bàn về bữa tối cho cả công ty.',
    lines: [
      ['Woman', 'Have you decided where to hold the company dinner this year?'],
      ['Man', 'We\'re thinking about the Riverside Restaurant. It has a private room that can seat up to sixty people.'],
      ['Woman', 'That sounds nice. What about the menu? Some of our colleagues don\'t eat meat.'],
      ['Man', 'The restaurant offers a vegetarian option, and they can also prepare halal dishes if we ask in advance.'],
      ['Woman', 'Perfect. I\'ll call them tomorrow to make a reservation for the fifteenth of December.']
    ],
    questions: [
      { q: 'Where might the company dinner be held?', opts: ['At the Riverside Restaurant.', 'At the office cafeteria.', 'At a hotel conference room.'], a: 0, e: 'Người đàn ông nhắc đến Riverside Restaurant.' },
      { q: 'What will the woman do tomorrow?', opts: ['Send a menu to her colleagues.', 'Call the restaurant to reserve.', 'Cook vegetarian dishes.'], a: 1, e: 'Cô ấy nói sẽ gọi nhà hàng để đặt bàn.' }
    ],
    keyVocab: [['private room', 'phòng riêng'], ['vegetarian option', 'lựa chọn món chay'], ['in advance', 'trước'], ['make a reservation', 'đặt bàn']]
  },
  {
    id: 'l9', part: 4, title: 'Airport gate announcement', scene: 'Thông báo tại cửa ra máy bay.',
    text: 'Attention, passengers traveling on Flight 482 to Seattle. Due to heavy fog in the Seattle area, the departure has been delayed by approximately forty minutes. The new boarding time will be 3:25 p.m. from Gate 12. Passengers with connecting flights should speak to a representative at the service desk. We apologize for any inconvenience and thank you for your patience.',
    questions: [
      { q: 'What is the reason for the delay?', opts: ['A mechanical problem.', 'Heavy fog.', 'Bad weather at the departure airport.'], a: 1, e: 'Thông báo nói "Due to heavy fog in the Seattle area".' },
      { q: 'What should passengers with connecting flights do?', opts: ['Go to Gate 12 immediately.', 'Speak to a representative at the service desk.', 'Wait for a refund.'], a: 1, e: 'Hành khách nối chuyến nên đến quầy dịch vụ.' }
    ],
    keyVocab: [['due to', 'do, vì'], ['departure', 'giờ khởi hành'], ['connecting flight', 'chuyến bay nối chuyến'], ['inconvenience', 'sự bất tiện']]
  },
  {
    id: 'l10', part: 4, title: 'Office relocation notice', scene: 'Thông báo nội bộ về việc chuyển văn phòng.',
    text: 'This is a reminder that our office will move to the new building on Oak Street this weekend. The movers will arrive on Saturday at 8 a.m. Please pack your personal belongings in the boxes provided by Friday afternoon. Computers and other equipment will be packed by the IT team, so you do not need to disconnect them. The new office will open for business as usual on Monday morning.',
    questions: [
      { q: 'What should employees do by Friday afternoon?', opts: ['Disconnect their computers.', 'Pack their personal belongings.', 'Meet the movers at the new building.'], a: 1, e: 'Yêu cầu đóng gói đồ cá nhân vào thùng trước chiều thứ Sáu.' },
      { q: 'Who will pack the computers?', opts: ['Each employee.', 'The movers.', 'The IT team.'], a: 2, e: 'Thông báo nói "Computers ... will be packed by the IT team".' }
    ],
    keyVocab: [['reminder', 'lời nhắc'], ['belongings', 'đồ đạc cá nhân'], ['disconnect', 'ngắt kết nối'], ['as usual', 'như bình thường']]
  },
  {
    id: 'l11', part: 4, title: 'Training workshop introduction', scene: 'Giới thiệu khóa đào tạo tại công ty.',
    text: 'Good morning, everyone, and welcome to our two-day customer service workshop. My name is Rachel Kim, and I will be your instructor for this session. Today we will focus on handling complaints effectively and communicating with customers on the phone. Tomorrow morning, we will practice writing professional emails. Please make sure you sign the attendance sheet at the back of the room before we begin.',
    questions: [
      { q: 'What is the main topic of today\'s session?', opts: ['Writing professional emails.', 'Handling customer complaints.', 'Managing a sales team.'], a: 1, e: 'Hôm nay tập trung vào "handling complaints effectively".' },
      { q: 'What are participants asked to do before the workshop begins?', opts: ['Turn off their phones.', 'Read a handout.', 'Sign the attendance sheet.'], a: 2, e: 'Người tham dự cần ký vào danh sách điểm danh.' }
    ],
    keyVocab: [['instructor', 'giảng viên'], ['effectively', 'hiệu quả'], ['attendance sheet', 'danh sách điểm danh'], ['handout', 'tài liệu phát tay']]
  },
  {
    id: 'l12', part: 4, title: 'Store promotion announcement', scene: 'Quảng cáo trên loa siêu thị.',
    text: 'Attention, shoppers! For the next three days only, save twenty percent on all winter clothing at Harper\'s Department Store. This offer applies to coats, sweaters, and boots for the whole family. Members of our loyalty program will receive an additional five percent discount at checkout. Don\'t forget to visit our third-floor café, where hot drinks are buy one, get one free until Sunday.',
    questions: [
      { q: 'What is on sale?', opts: ['Hot drinks only.', 'All winter clothing.', 'Shoes and bags.'], a: 1, e: 'Giảm giá 20% cho tất cả quần áo mùa đông.' },
      { q: 'What benefit do loyalty program members get?', opts: ['Free coffee.', 'An extra five percent discount.', 'A gift card.'], a: 1, e: 'Thành viên được giảm thêm 5%.' }
    ],
    keyVocab: [['save twenty percent', 'tiết kiệm 20%'], ['offer applies to', 'ưu đãi áp dụng cho'], ['loyalty program', 'chương trình khách hàng thân thiết'], ['at checkout', 'khi thanh toán']]
  },
  {
    id: 'l13', part: 4, title: 'Voicemail about a shipment', scene: 'Tin nhắn thoại từ nhà cung cấp.',
    text: 'Hello, this is Tom Bradley from Bradley Office Supplies. I\'m calling about your order number 5072. Unfortunately, the standing desks you requested are currently out of stock. We expect to receive a new shipment by the end of this week. I can either hold your order until the desks arrive or send the rest of your items now at no extra charge. Please call me back at 555-0139 before noon tomorrow.',
    questions: [
      { q: 'Why is the caller contacting the customer?', opts: ['To confirm a delivery address.', 'To inform them that an item is out of stock.', 'To ask for payment.'], a: 1, e: 'Mặt hàng "standing desks" đang hết hàng.' },
      { q: 'What does the caller offer to do?', opts: ['Cancel the order automatically.', 'Send the other items now without an extra charge.', 'Deliver the desks tomorrow morning.'], a: 1, e: 'Anh ấy đề nghị gửi các món còn lại ngay, không tính thêm phí.' }
    ],
    keyVocab: [['out of stock', 'hết hàng'], ['shipment', 'lô hàng'], ['at no extra charge', 'không tính thêm phí'], ['call back', 'gọi lại']]
  },
  {
    id: 'l14', part: 4, title: 'Conference schedule announcement', scene: 'Thông báo tại hội nghị.',
    text: 'Good afternoon, conference attendees. This is a quick update to today\'s schedule. The keynote speech by Dr. Maria Santos will begin at 1:30 p.m. in the Grand Ballroom instead of the main auditorium. The afternoon breakout sessions will still take place as planned in rooms A and B. Also, please note that lunch will be served in the garden terrace from noon to 1:15 p.m. Thank you.',
    questions: [
      { q: 'What has changed in the schedule?', opts: ['The location of the keynote speech.', 'The time of the breakout sessions.', 'The lunch menu.'], a: 0, e: 'Bài phát biểu chính chuyển sang Grand Ballroom.' },
      { q: 'Where will lunch be served?', opts: ['In the main auditorium.', 'In rooms A and B.', 'In the garden terrace.'], a: 2, e: 'Bữa trưa phục vụ tại garden terrace.' }
    ],
    keyVocab: [['keynote speech', 'bài phát biểu chính'], ['auditorium', 'hội trường'], ['breakout session', 'phiên thảo luận nhóm'], ['as planned', 'như dự kiến']]
  },
  {
    id: 'l15', part: 4, title: 'Wellness program announcement', scene: 'Thông báo về chương trình chăm sóc sức khỏe nhân viên.',
    text: 'At Meridian Bank, we believe that healthy employees are happier and more productive. That is why we are launching a new wellness program starting next month. All full-time staff can take part in free yoga classes every Tuesday and Thursday after work in the training room. In addition, the company will cover half the cost of gym memberships for employees who sign up before the end of the month. Visit the HR portal for more details.',
    questions: [
      { q: 'What is the purpose of the announcement?', opts: ['To introduce a new employee wellness program.', 'To open a new bank branch.', 'To announce a change in working hours.'], a: 0, e: 'Giới thiệu chương trình wellness mới cho nhân viên.' },
      { q: 'What will the company do for employees who sign up early?', opts: ['Give them a free training room.', 'Pay half of their gym membership.', 'Let them leave work early on Tuesdays.'], a: 1, e: 'Công ty chi trả một nửa phí phòng gym.' }
    ],
    keyVocab: [['wellness program', 'chương trình chăm sóc sức khỏe'], ['take part in', 'tham gia'], ['cover half the cost', 'chi trả một nửa chi phí'], ['sign up', 'đăng ký']]
  },
  {
    id: 'l16', part: 4, title: 'Road construction notice', scene: 'Thông báo của thành phố về việc sửa đường.',
    text: 'This is a public notice from the city department of transportation. Beginning on Monday, April 6, Pine Street will be closed to all traffic between First Avenue and Lake Road for road repairs. The work is expected to last for two weeks. Drivers are advised to use Oak Street or Highway 9 as alternative routes. Local shops on Pine Street will remain open during the construction, and pedestrian access will be maintained at all times.',
    questions: [
      { q: 'Why will Pine Street be closed?', opts: ['For a street festival.', 'For road repairs.', 'For a film shoot.'], a: 1, e: 'Đóng đường để sửa chữa ("for road repairs").' },
      { q: 'What does the notice say about local shops?', opts: ['They will close for two weeks.', 'They will move to Oak Street.', 'They will stay open during construction.'], a: 2, e: 'Các cửa hàng địa phương vẫn mở cửa trong thời gian thi công.' }
    ],
    keyVocab: [['public notice', 'thông báo công cộng'], ['be closed to traffic', 'cấm lưu thông'], ['alternative route', 'tuyến đường thay thế'], ['pedestrian access', 'lối đi cho người đi bộ']]
  }
];
