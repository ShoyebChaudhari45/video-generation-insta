Total video: 57.6 s · voice ends ~54.8 s

[0:00.25 → 0:04.32]  तुम्हारा password company को भी नहीं पता... अगर वो company सही है। कैसे?
[0:04.82 → 0:09.38]  अच्छी websites तुम्हारा password save ही नहीं करतीं। वो उसका hash save करती हैं।
[0:09.58 → 0:14.76]  Hash एक one-way machine है। Password अंदर डालो, एक लंबा random सा code बाहर।
[0:14.96 → 0:18.99]  उल्टा नहीं चलता। Code से password वापस निकालना practically नामुमकिन।
[0:19.19 → 0:22.21]  और एक letter भी बदलो, तो पूरा code बदल जाता है।
[0:22.41 → 0:28.86]  Login करते वक्त? तुम्हारे password का hash फिर से बनता है, और match किया जाता है। Match, तो अंदर।
[0:29.06 → 0:35.33]  साथ में salt भी मिलाते हैं: हर user का अलग random टुकड़ा, ताकि दो same passwords का hash भी अलग हो।
[0:35.53 → 0:40.80]  इसीलिए forgot password पे नया password बनाना पड़ता है। पुराना कोई दिखा ही नहीं सकता।
[0:41.00 → 0:47.34]  और अगर कोई site तुम्हारा पुराना password email पे भेज दे? Red flag। मतलब वो plain text में save कर रही है।
[0:47.54 → 0:54.77]  System design interview में ये सवाल आता है। Save करो, और उस दोस्त को भेजो, जो सब जगह एक ही password रखता है।
