import Cycles "mo:base/ExperimentalCycles";
import Nat "mo:base/Nat";
import Principal "mo:base/Principal";
import OrderedMap "mo:base/OrderedMap";
import Text "mo:base/Text";
import Iter "mo:base/Iter";

actor Main {
  transient let textMap = OrderedMap.Make<Text>(Text.compare);

  var profitMargins = textMap.empty<Text>();
  var ivaOptions = textMap.empty<Text>();

  
  profitMargins := textMap.fromIter<Text>(Iter.fromArray([("30", "30%"), ("40", "40%")]));
  ivaOptions := textMap.fromIter<Text>(Iter.fromArray([("0", "0%"), ("4", "4%"), ("7.5", "7.5%"), ("10", "10%"), ("21", "21%")]));

  public query func getProfitMarginOptions() : async [(Text, Text)] {
    Iter.toArray(textMap.entries(profitMargins));
  };

  public query func getIvaOptions() : async [(Text, Text)] {
    Iter.toArray(textMap.entries(ivaOptions));
  };

type __CAFFEINE_STORAGE_RefillInformation = {
    proposed_top_up_amount: ?Nat;
};

type __CAFFEINE_STORAGE_RefillResult = {
    success: ?Bool;
    topped_up_amount: ?Nat;
};

    public shared (msg) func __CAFFEINE_STORAGE_refillCashier(refill_information: ?__CAFFEINE_STORAGE_RefillInformation) : async __CAFFEINE_STORAGE_RefillResult {
    let cashier = Principal.fromText("72ch2-fiaaa-aaaar-qbsvq-cai");
    
    assert (cashier == msg.caller);
    
    let current_balance = Cycles.balance();
    let reserved_cycles : Nat = 400_000_000_000;
    
    let current_free_cycles_count : Nat = Nat.sub(current_balance, reserved_cycles);
    
    let cycles_to_send : Nat = switch (refill_information) {
        case null { current_free_cycles_count };
        case (?info) {
            switch (info.proposed_top_up_amount) {
                case null { current_free_cycles_count };
                case (?proposed) { Nat.min(proposed, current_free_cycles_count) };
            }
        };
    };

    let target_canister = actor(Principal.toText(cashier)) : actor {
        account_top_up_v1 : ({ account : Principal }) -> async ();
    };
    
    let current_principal = Principal.fromActor(Main);
    
    await (with cycles = cycles_to_send) target_canister.account_top_up_v1({ account = current_principal });
    
    return {
        success = ?true;
        topped_up_amount = ?cycles_to_send;
    };
};
};
