import OrderedMap "mo:base/OrderedMap";
import Text "mo:base/Text";
import Iter "mo:base/Iter";

actor {
  transient let textMap = OrderedMap.Make<Text>(Text.compare);

  var profitMargins = textMap.empty<Text>();
  var ivaOptions = textMap.empty<Text>();

  // Initialize the options
  profitMargins := textMap.fromIter<Text>(Iter.fromArray([("30", "30%"), ("40", "40%")]));
  ivaOptions := textMap.fromIter<Text>(Iter.fromArray([("0", "0%"), ("4", "4%"), ("7.5", "7.5%"), ("10", "10%"), ("21", "21%")]));

  public query func getProfitMarginOptions() : async [(Text, Text)] {
    Iter.toArray(textMap.entries(profitMargins));
  };

  public query func getIvaOptions() : async [(Text, Text)] {
    Iter.toArray(textMap.entries(ivaOptions));
  };
};
