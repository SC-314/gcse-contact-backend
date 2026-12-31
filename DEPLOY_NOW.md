# 🚀 RENDER DEPLOYMENT - FINAL STEPS

## ✅ GitHub Repository Created
Your backend is live at: https://github.com/SC-314/gcse-contact-backend

## 📋 Deploy to Render NOW:

### 1. Go to Render Dashboard
https://dashboard.render.com/create?type=web

### 2. Connect Repository
- Click "Connect a repository"
- Select: **SC-314/gcse-contact-backend**

### 3. Configure Service
```
Name: gcse-contact-api
Environment: Node
Branch: master
Build Command: npm install
Start Command: npm start
```

### 4. Add Environment Variables (REQUIRED!)
Click "Advanced" → "Add Environment Variable"

```
EMAIL_USER = drgdswfrgg@gmail.com
EMAIL_PASSWORD = [YOUR GMAIL APP PASSWORD]
PORT = 3000
```

**🔑 Get Gmail App Password:**
1. Go to: https://myaccount.google.com/apppasswords
2. Create new app password
3. Copy and paste it above

### 5. Deploy!
- Click "Create Web Service"
- Wait 2-3 minutes for deployment
- You'll get a URL like: `https://gcse-contact-api.onrender.com`

### 6. Update Frontend URLs
Once deployed, your URL will be: `https://gcse-contact-api.onrender.com`

**Both websites are ALREADY configured to use this URL!**
- ✅ GCSE Mathematics site
- ✅ Revision Book Store site

Just deploy and it works automatically! 🎉

## 🧪 Test After Deployment
1. Visit: https://gcse-mathematics.vercel.app
2. Scroll to "Contact Us" section
3. Fill out form and submit
4. Check your email: drgdswfrgg@gmail.com

## ⚡ Your Live URLs
- Backend API: https://gcse-contact-api.onrender.com (after deployment)
- Frontend 1: https://gcse-mathematics.vercel.app ✅
- Frontend 2: https://revision-book-store.vercel.app ✅

---

**Current Status:**
- ✅ Backend code ready
- ✅ GitHub repository created
- ✅ Frontend sites deployed
- ⏳ Waiting for Render deployment (you do this step)

**Once deployed, both contact forms will work instantly!** 🚀
