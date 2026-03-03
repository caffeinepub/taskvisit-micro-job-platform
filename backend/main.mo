import Array "mo:core/Array";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Management
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Contact Form Management
  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compareByTimestamp(a : ContactSubmission, b : ContactSubmission) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let submissions = Map.empty<Nat, ContactSubmission>();
  var nextId = 1;

  // Public contact form submission - accessible to everyone including guests
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async Nat {
    if (name.isEmpty() or email.isEmpty() or message.isEmpty()) {
      Runtime.trap("All fields must be filled out. ");
    };

    let submission : ContactSubmission = {
      id = nextId;
      name;
      email;
      message;
      timestamp = Time.now();
    };

    submissions.add(nextId, submission);
    nextId += 1;
    submission.id;
  };

  // Admin-only: View all submissions
  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can access submissions");
    };

    submissions.values().toArray().sort(ContactSubmission.compareByTimestamp);
  };

  // Admin-only: View specific submission by ID
  public query ({ caller }) func getSubmissionById(id : Nat) : async ContactSubmission {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can access submissions");
    };

    switch (submissions.get(id)) {
      case (null) { Runtime.trap("Submission with ID " # id.toText() # " not found") };
      case (?submission) { submission };
    };
  };

  // Admin-only: View submissions by email
  public query ({ caller }) func getAllSubmissionsByEmail(email : Text) : async [ContactSubmission] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can access submissions");
    };

    submissions.values().toArray().filter(
      func(submission) { Text.equal(submission.email, email) }
    ).sort(ContactSubmission.compareByTimestamp);
  };
};
