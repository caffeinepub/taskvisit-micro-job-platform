import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import List "mo:core/List";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Migration "migration";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Management
  public type UserProfile = {
    id : Nat;
    name : Text;
    email : Text;
    role : AccessControl.UserRole;
    walletBalance : Float;
    referralCode : Text;
    referredBy : ?Text;
    joinDate : Time.Time;
  };

  module UserProfile {
    public func compareByJoinDate(a : UserProfile, b : UserProfile) : Order.Order {
      Int.compare(b.joinDate, a.joinDate);
    };
  };

  var nextUserId = 1;
  let users = Map.empty<Nat, UserProfile>();
  let principalToUserId = Map.empty<Principal, Nat>();

  // Task Management
  public type Task = {
    id : Nat;
    title : Text;
    description : Text;
    reward : Float;
    maxWorkers : Nat;
    completedCount : Nat;
    status : TaskStatus;
    category : Text;
    postedBy : AccessControl.UserRole;
    createdAt : Time.Time;
  };

  public type TaskStatus = {
    #active;
    #closed;
  };

  module Task {
    public func compareByCreatedAt(a : Task, b : Task) : Order.Order {
      Int.compare(b.createdAt, a.createdAt);
    };
  };

  var nextTaskId = 1;
  let tasks = Map.empty<Nat, Task>();

  // Submission Management
  public type Submission = {
    id : Nat;
    taskId : Nat;
    userId : Nat;
    proofText : Text;
    status : SubmissionStatus;
    submittedAt : Time.Time;
  };

  public type SubmissionStatus = {
    #pending;
    #approved;
    #rejected;
  };

  module Submission {
    public func compareBySubmittedAt(a : Submission, b : Submission) : Order.Order {
      Int.compare(b.submittedAt, a.submittedAt);
    };
  };

  var nextSubmissionId = 1;
  let submissions = Map.empty<Nat, Submission>();
  let userTaskSubmissions = Map.empty<Text, Nat>();

  // Withdrawal Management
  public type WithdrawalMethod = {
    #bKash;
    #Rocket;
    #Nagad;
    #Bank;
  };

  public type Withdrawal = {
    id : Nat;
    userId : Nat;
    amount : Float;
    method : WithdrawalMethod;
    status : WithdrawalStatus;
    createdAt : Time.Time;
  };

  public type WithdrawalStatus = {
    #pending;
    #approved;
    #rejected;
  };

  module Withdrawal {
    public func compareByCreatedAt(a : Withdrawal, b : Withdrawal) : Order.Order {
      Int.compare(b.createdAt, a.createdAt);
    };
  };

  var nextWithdrawalId = 1;
  let withdrawals = Map.empty<Nat, Withdrawal>();

  // Helper function to get user ID from principal
  func getUserIdFromPrincipal(principal : Principal) : ?Nat {
    principalToUserId.get(principal);
  };

  // Helper function to verify ownership
  func verifyOwnership(caller : Principal, userId : Nat) : Bool {
    switch (getUserIdFromPrincipal(caller)) {
      case (?callerUserId) { callerUserId == userId };
      case (null) { false };
    };
  };

  // Required frontend functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    switch (getUserIdFromPrincipal(caller)) {
      case (?userId) { users.get(userId) };
      case (null) { null };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    switch (getUserIdFromPrincipal(caller)) {
      case (?userId) {
        if (userId != profile.id) {
          Runtime.trap("Unauthorized: Cannot modify another user's profile");
        };
        users.add(userId, profile);
      };
      case (null) {
        Runtime.trap("User not found");
      };
    };
  };

  // User Registration
  public type UserInput = {
    name : Text;
    email : Text;
    referralCode : ?Text;
  };

  public type RegisterResult = {
    userId : Nat;
  };

  public shared ({ caller }) func registerUser(input : UserInput) : async RegisterResult {
    // Check if user already registered
    switch (getUserIdFromPrincipal(caller)) {
      case (?_) { Runtime.trap("User already registered") };
      case (null) {};
    };

    let newUser : UserProfile = {
      id = nextUserId;
      name = input.name;
      email = input.email;
      role = #user;
      walletBalance = 0;
      referralCode = "REF" # nextUserId.toText();
      referredBy = input.referralCode;
      joinDate = Time.now();
    };

    users.add(nextUserId, newUser);
    principalToUserId.add(caller, nextUserId);

    // Assign user role in access control
    AccessControl.assignRole(accessControlState, caller, caller, #user);

    nextUserId += 1;

    { userId = newUser.id };
  };

  // Get User Profile - with ownership check
  public query ({ caller }) func getUserProfile(userId : Nat) : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };

    if (not verifyOwnership(caller, userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };

    users.get(userId);
  };

  // Admin: List All Users
  public query ({ caller }) func getAllUsers() : async [UserProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };
    users.values().toArray().sort(UserProfile.compareByJoinDate);
  };

  // Task Management
  public type TaskInput = {
    title : Text;
    description : Text;
    reward : Float;
    maxWorkers : Nat;
    category : Text;
  };

  public type TaskResult = {
    taskId : Nat;
  };

  public shared ({ caller }) func createTask(input : TaskInput) : async TaskResult {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };

    let newTask : Task = {
      id = nextTaskId;
      title = input.title;
      description = input.description;
      reward = input.reward;
      maxWorkers = input.maxWorkers;
      completedCount = 0;
      status = #active;
      category = input.category;
      postedBy = #admin;
      createdAt = Time.now();
    };

    tasks.add(nextTaskId, newTask);

    nextTaskId += 1;
    { taskId = newTask.id };
  };

  // List active tasks
  public query ({ caller }) func getActiveTasks() : async [Task] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };
    tasks.values().toArray().filter(
      func(task) {
        switch (task.status) {
          case (#active) { true };
          case (_) { false };
        };
      }
    ).sort(Task.compareByCreatedAt);
  };

  // Get task details by ID
  public query ({ caller }) func getTask(taskId : Nat) : async Task {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };
    switch (tasks.get(taskId)) {
      case (null) { Runtime.trap("Task not found") };
      case (?task) { task };
    };
  };

  // Task Submission
  public type SubmissionInput = {
    taskId : Nat;
    proofText : Text;
  };

  public type SubmissionResult = {
    submissionId : Nat;
  };

  public shared ({ caller }) func submitTask(userId : Nat, input : SubmissionInput) : async SubmissionResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit tasks");
    };

    if (not verifyOwnership(caller, userId)) {
      Runtime.trap("Unauthorized: Can only submit tasks for yourself");
    };

    switch (tasks.get(input.taskId)) {
      case (null) { Runtime.trap("Task not found") };
      case (?task) {
        switch (task.status) {
          case (#closed) { Runtime.trap("Task is closed") };
          case (#active) {};
        };

        let submissionKey = userId.toText() # "-" # input.taskId.toText();
        switch (userTaskSubmissions.get(submissionKey)) {
          case (?_) { Runtime.trap("You have already submitted this task") };
          case (null) {};
        };

        let newSubmission : Submission = {
          id = nextSubmissionId;
          taskId = input.taskId;
          userId = userId;
          proofText = input.proofText;
          status = #pending;
          submittedAt = Time.now();
        };

        submissions.add(nextSubmissionId, newSubmission);
        userTaskSubmissions.add(submissionKey, nextSubmissionId);

        nextSubmissionId += 1;
        { submissionId = newSubmission.id };
      };
    };
  };

  // Get user's own submissions
  public query ({ caller }) func getMySubmissions(userId : Nat) : async [Submission] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };

    if (not verifyOwnership(caller, userId)) {
      Runtime.trap("Unauthorized: Can only view your own submissions");
    };

    submissions.values().toArray().filter(
      func(s) { s.userId == userId }
    ).sort(Submission.compareBySubmittedAt);
  };

  // Approve Submission
  public shared ({ caller }) func approveSubmission(submissionId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };

    switch (submissions.get(submissionId)) {
      case (null) { Runtime.trap("Submission not found") };
      case (?submission) {
        let updatedSubmission = { submission with status = #approved };
        submissions.add(submissionId, updatedSubmission);

        switch (users.get(submission.userId)) {
          case (?user) {
            let taskReward = getTaskReward(submission.taskId);
            let updatedUser = { user with walletBalance = user.walletBalance + taskReward };
            users.add(user.id, updatedUser);
          };
          case (null) {};
        };
      };
    };
  };

  // Reject Submission
  public shared ({ caller }) func rejectSubmission(submissionId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };

    switch (submissions.get(submissionId)) {
      case (null) { Runtime.trap("Submission not found") };
      case (?submission) {
        let updatedSubmission = { submission with status = #rejected };
        submissions.add(submissionId, updatedSubmission);
      };
    };
  };

  // Get task reward
  func getTaskReward(taskId : Nat) : Float {
    switch (tasks.get(taskId)) {
      case (null) { 0 };
      case (?task) { task.reward };
    };
  };

  // Withdrawals
  public type WithdrawalInput = {
    userId : Nat;
    amount : Float;
    method : WithdrawalMethod;
  };

  public type WithdrawalResult = {
    withdrawalId : Nat;
  };

  public shared ({ caller }) func requestWithdrawal(input : WithdrawalInput) : async WithdrawalResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can request withdrawals");
    };

    if (not verifyOwnership(caller, input.userId)) {
      Runtime.trap("Unauthorized: Can only request withdrawals for yourself");
    };

    switch (users.get(input.userId)) {
      case (null) { Runtime.trap("User not found") };
      case (?user) {
        if (user.walletBalance < input.amount) {
          Runtime.trap("Insufficient balance");
        };

        let newWithdrawal : Withdrawal = {
          id = nextWithdrawalId;
          userId = input.userId;
          amount = input.amount;
          method = input.method;
          status = #pending;
          createdAt = Time.now();
        };

        withdrawals.add(nextWithdrawalId, newWithdrawal);

        nextWithdrawalId += 1;
        { withdrawalId = newWithdrawal.id };
      };
    };
  };

  // Approve Withdrawal
  public shared ({ caller }) func approveWithdrawal(withdrawalId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };

    switch (withdrawals.get(withdrawalId)) {
      case (null) { Runtime.trap("Withdrawal not found") };
      case (?withdrawal) {
        switch (users.get(withdrawal.userId)) {
          case (?user) {
            let updatedUser = { user with walletBalance = user.walletBalance - withdrawal.amount };
            users.add(user.id, updatedUser);
          };
          case (null) {};
        };

        let updatedWithdrawal = { withdrawal with status = #approved };
        withdrawals.add(withdrawalId, updatedWithdrawal);
      };
    };
  };

  // Reject Withdrawal
  public shared ({ caller }) func rejectWithdrawal(withdrawalId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };

    switch (withdrawals.get(withdrawalId)) {
      case (null) { Runtime.trap("Withdrawal not found") };
      case (?withdrawal) {
        let updatedWithdrawal = { withdrawal with status = #rejected };
        withdrawals.add(withdrawalId, updatedWithdrawal);
      };
    };
  };

  // Seed Data - Initialize with tasks and admin user
  public shared ({ caller }) func seedData() : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Admins only");
    };

    let sampleTasks : [Task] = [
      {
        id = nextTaskId;
        title = "Follow Instagram Account";
        description = "Follow the provided Instagram account and share a screenshot as proof.";
        reward = 0.05;
        maxWorkers = 100;
        completedCount = 0;
        status = #active;
        category = "Social Media";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 1;
        title = "Watch YouTube Video";
        description = "Watch the linked YouTube video entirely and submit a proof screenshot.";
        reward = 0.03;
        maxWorkers = 200;
        completedCount = 0;
        status = #active;
        category = "Video";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 2;
        title = "Telegram Channel Join";
        description = "Join our Telegram channel and submit your username as proof.";
        reward = 0.02;
        maxWorkers = 300;
        completedCount = 0;
        status = #active;
        category = "Messenger";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 3;
        title = "Google Review Submission";
        description = "Submit a review for our business on Google and upload a screenshot.";
        reward = 0.08;
        maxWorkers = 50;
        completedCount = 0;
        status = #active;
        category = "Reviews";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 4;
        title = "Facebook Page Like";
        description = "Like the given Facebook page and submit a screenshot as proof.";
        reward = 0.04;
        maxWorkers = 150;
        completedCount = 0;
        status = #active;
        category = "Social Media";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 5;
        title = "Spotify Playlist Follow";
        description = "Follow our Spotify playlist and submit proof via screenshot.";
        reward = 0.06;
        maxWorkers = 100;
        completedCount = 0;
        status = #active;
        category = "Music";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 6;
        title = "Amazon Product Review";
        description = "Write a review for our product on Amazon and upload evidence.";
        reward = 0.09;
        maxWorkers = 30;
        completedCount = 0;
        status = #active;
        category = "Reviews";
        postedBy = #admin;
        createdAt = Time.now();
      },
      {
        id = nextTaskId + 7;
        title = "Twitter Retweet";
        description = "Retweet the specific tweet and submit a screenshot as proof.";
        reward = 0.02;
        maxWorkers = 500;
        completedCount = 0;
        status = #active;
        category = "Social Media";
        postedBy = #admin;
        createdAt = Time.now();
      },
    ];

    for (task in sampleTasks.values()) {
      tasks.add(task.id, task);
      nextTaskId += 1;
    };

    let adminUser : UserProfile = {
      id = nextUserId;
      name = "Admin";
      email = "admin@example.com";
      role = #admin;
      walletBalance = 0;
      referralCode = "ADMIN";
      referredBy = null;
      joinDate = Time.now();
    };

    users.add(nextUserId, adminUser);
    nextUserId += 1;
  };

  // Referral System
  public type ReferralInfo = {
    myReferralCode : Text;
    referredUsers : [UserProfile];
    totalReferralEarnings : Float;
  };

  public query ({ caller }) func getReferralInfo(userId : Nat) : async ReferralInfo {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };

    if (not verifyOwnership(caller, userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own referral info");
    };

    switch (users.get(userId)) {
      case (null) { Runtime.trap("User not found") };
      case (?user) {
        let referredUsers = users.values().toArray().filter(
          func(u) {
            switch (u.referredBy) {
              case (null) { false };
              case (?referralCode) { referralCode == user.referralCode };
            };
          }
        );
        {
          myReferralCode = user.referralCode;
          referredUsers;
          totalReferralEarnings = 0;
        };
      };
    };
  };

  // Get Wallet Balance
  public query ({ caller }) func getWalletBalance(userId : Nat) : async Float {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };

    if (not verifyOwnership(caller, userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own wallet balance");
    };

    switch (users.get(userId)) {
      case (null) { Runtime.trap("User not found") };
      case (?user) { user.walletBalance };
    };
  };

  // Get Withdrawal History
  public query ({ caller }) func getWithdrawalHistory(userId : Nat) : async [Withdrawal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Authentication required");
    };

    if (not verifyOwnership(caller, userId) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own withdrawal history");
    };

    withdrawals.values().toArray().filter(
      func(w) { w.userId == userId }
    ).sort(Withdrawal.compareByCreatedAt);
  };

  // Platform Stats - public for anyone to view
  public type PlatformStats = {
    totalUsers : Nat;
    totalTasks : Nat;
    totalTasksDone : Nat;
    totalPaid : Float;
  };

  public query func getPlatformStats() : async PlatformStats {
    let totalTasksDone = submissions.values().toArray().filter(
      func(s) {
        switch (s.status) {
          case (#approved) { true };
          case (_) { false };
        };
      }
    ).size();

    var totalPaid = 0.0;
    for (withdrawal in withdrawals.values()) {
      switch (withdrawal.status) {
        case (#approved) {
          totalPaid += withdrawal.amount;
        };
        case (_) {};
      };
    };

    {
      totalUsers = users.size();
      totalTasks = tasks.size();
      totalTasksDone;
      totalPaid;
    };
  };
};
