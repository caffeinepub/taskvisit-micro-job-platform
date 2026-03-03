import AccessControl "authorization/access-control";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  type OldUserProfile = {
    name : Text;
  };

  type OldContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type OldActor = {
    userProfiles : Map.Map<Principal, OldUserProfile>;
    submissions : Map.Map<Nat, OldContactSubmission>;
    nextId : Nat;
    accessControlState : AccessControl.AccessControlState;
  };

  public func run(old : OldActor) : {
    nextUserId : Nat;
    users : Map.Map<Nat, {
      id : Nat;
      name : Text;
      email : Text;
      role : AccessControl.UserRole;
      walletBalance : Float;
      referralCode : Text;
      referredBy : ?Text;
      joinDate : Time.Time;
    }>;
    principalToUserId : Map.Map<Principal, Nat>;
    nextTaskId : Nat;
    tasks : Map.Map<Nat, {
      id : Nat;
      title : Text;
      description : Text;
      reward : Float;
      maxWorkers : Nat;
      completedCount : Nat;
      status : { #active; #closed };
      category : Text;
      postedBy : AccessControl.UserRole;
      createdAt : Time.Time;
    }>;
    nextSubmissionId : Nat;
    submissions : Map.Map<Nat, {
      id : Nat;
      taskId : Nat;
      userId : Nat;
      proofText : Text;
      status : { #pending; #approved; #rejected };
      submittedAt : Time.Time;
    }>;
    userTaskSubmissions : Map.Map<Text, Nat>;
    nextWithdrawalId : Nat;
    withdrawals : Map.Map<Nat, {
      id : Nat;
      userId : Nat;
      amount : Float;
      method : { #bKash; #Rocket; #Nagad; #Bank };
      status : { #pending; #approved; #rejected };
      createdAt : Time.Time;
    }>;
    accessControlState : AccessControl.AccessControlState;
  } {
    {
      nextUserId = 1;
      users = Map.empty<Nat, {
        id : Nat;
        name : Text;
        email : Text;
        role : AccessControl.UserRole;
        walletBalance : Float;
        referralCode : Text;
        referredBy : ?Text;
        joinDate : Time.Time;
      }>();
      principalToUserId = Map.empty<Principal, Nat>();
      nextTaskId = 1;
      tasks = Map.empty<Nat, {
        id : Nat;
        title : Text;
        description : Text;
        reward : Float;
        maxWorkers : Nat;
        completedCount : Nat;
        status : { #active; #closed };
        category : Text;
        postedBy : AccessControl.UserRole;
        createdAt : Time.Time;
      }>();
      nextSubmissionId = old.nextId;
      submissions = Map.empty<Nat, {
        id : Nat;
        taskId : Nat;
        userId : Nat;
        proofText : Text;
        status : { #pending; #approved; #rejected };
        submittedAt : Time.Time;
      }>();
      userTaskSubmissions = Map.empty<Text, Nat>();
      nextWithdrawalId = 1;
      withdrawals = Map.empty<Nat, {
        id : Nat;
        userId : Nat;
        amount : Float;
        method : { #bKash; #Rocket; #Nagad; #Bank };
        status : { #pending; #approved; #rejected };
        createdAt : Time.Time;
      }>();
      accessControlState = old.accessControlState;
    };
  };
};
