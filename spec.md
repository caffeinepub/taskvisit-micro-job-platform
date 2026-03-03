# TaskVisit Clone - Micro-Job Platform

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full micro-job/freelance platform modeled after taskvisit.com
- Landing/home page with hero section, live task stream, stats counter, how-it-works, CTA
- Login page (email + password, remember me, forgot password link)
- Register page (name, email, password, referral code optional)
- User dashboard (wallet balance, available tasks, completed tasks, earnings)
- Task listing page (browse and filter micro-tasks)
- Task detail / submit proof page
- Referral program page (referral link, referral stats)
- Wallet/withdrawal page (balance, withdrawal history)
- Admin panel basics (post tasks, view users)
- Navigation with sticky header, mobile hamburger modal
- Footer with company/services/support columns and social links

### Modify
N/A

### Remove
N/A

## Implementation Plan

### Backend (Motoko)
1. User model: id, name, email, passwordHash, role (user/admin), walletBalance, referralCode, referredBy, joinDate
2. Task model: id, title, description, reward, maxWorkers, completedCount, status (active/closed), postedBy, category
3. Submission model: id, taskId, userId, proofText, status (pending/approved/rejected), submittedAt
4. Referral model: userId, referredUsers[], totalEarned
5. Withdrawal model: id, userId, amount, method, status, requestedAt

### API Endpoints
- register(name, email, password, referralCode?) -> Result
- login(email, password) -> Result<SessionToken>
- getProfile() -> User
- listTasks() -> [Task]
- getTask(taskId) -> Task
- submitTask(taskId, proof) -> Result
- getMySubmissions() -> [Submission]
- getWalletBalance() -> Float
- requestWithdrawal(amount, method) -> Result
- getReferralInfo() -> ReferralInfo
- adminPostTask(title, description, reward, maxWorkers) -> Result (admin only)
- adminListUsers() -> [User] (admin only)
- adminApproveSubmission(submissionId) -> Result (admin only)
- getStats() -> { totalUsers, totalTasks, totalDone, totalPaid }

### Frontend Pages
1. Home/Landing - hero, stats bar, live task stream cards, how-it-works, CTA section
2. Login - centered card, email/password form
3. Register - name, email, password, optional referral code
4. Dashboard - greeting, wallet card, task stats cards, recent tasks table
5. Tasks - grid/list of active tasks with category filter
6. Task Detail - description, reward, worker count, submit proof form
7. Referral - referral link share, stats (invited, earned)
8. Wallet - balance display, withdrawal form (amount, method selector), history table
9. Navigation - sticky header with logo, nav links, login/register buttons; mobile modal
10. Footer - 4-column layout with social icons
