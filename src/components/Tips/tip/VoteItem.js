import { View, Text, StyleSheet, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import Divider from "../../Divider";
import IconComponent from "../../IconComponent";
import { supabase } from "../../../utils/supabase";

const getVoteCount = async (voteId, tipSubjectId) => {
  const { data, error } = await supabase.from("uservotes").select("*");
  if (error) {
    console.error("Error fetching userVotes:", error.message);
    return;
  } else {
    const votesCountData = data.filter((e) => {
      return e.subjectid === tipSubjectId && e.voteid === voteId;
    });
    return votesCountData;
  }
};

const addVoteToDb = async (user, voteId, tipSubjectId) => {
  const { data, error } = await supabase.rpc("voteAdd", {
    did: user.deviceid, //device
    vid: voteId, //vote id
    sid: tipSubjectId, //subject alebo main tip id
  });
  if (error) {
    console.error("Error fetching removeInDb:", error.message);
    return;
  } else {
    return data;
  }
};

const removeVoteFromDb = async (user, voteId, tipSubjectId) => {
  const { data, error } = await supabase.rpc("voteRemove", {
    did: user.deviceid, //device
    vid: voteId, //vote id
    sid: tipSubjectId, //subject alebo main tip id
    //NEMAM PROCKU voteRemove
    // TREBA ESTE NASTAVIT AK JE ZACEKNUTE TAK NEDOVOLI ZACEKNUT INE KYM ZACENKNUTIE NEZRUSIM CO ODMAZE AJ ZAZNAM Z DB
  });
  if (error) {
    console.error("Error fetching removeInDb:", error.message);
    return;
  }
};

const VoteItem = ({ data, user, tipId }) => {
  const [checked, setSelection] = useState(false);
  const [count, setCount] = useState(Number(data.votes));

  useEffect(() => {
    getVoteCount(data.id, tipId).then((e) => console.log(setCount(e.length)));
  }, []);

  const handleChangeVote = () => {

    // TU vyriesit najprv zacekovanie  az potom  pristupnit VZDY MOZE BYT IBA JEDEN ZACEKNUTY 

    setSelection(!checked);
    if (!checked) {
      addVoteToDb(user, data.id, tipId)
        .then((e) => setCount(count + 1))
        .catch((e) => console.log(e, "add vote then catch"));
    } else {
      removeVoteFromDb(user, data.id, tipId)
        .then((e) => setCount(count - 1))
        .catch((e) => console.log(e, "remove vote then catch"));
    }
  };
  return (
    <View className="w-full">
      <View className="flex flex-row justify-between">
        <Text>{data.titletip}</Text>
        <View className="flex flex-row gap-2">
          <Text>
            Actual {count} {count > 1 ? "votes" : "vote"}
          </Text>
          <View className="flex flex-row items-center gap-1">
            <Pressable onPress={handleChangeVote}>
              <View className="flex flex-row items-center gap-1">
                <View
                  style={[
                    styles.checkboxBase,
                    checked && styles.checkboxChecked,
                  ]}
                >
                  {checked && (
                    <IconComponent
                      name="faCheck"
                      color="white"
                      size={15}
                      isSolid
                    />
                  )}
                </View>
                <Text className="text-xs">vote</Text>
              </View>
            </Pressable>

            {/* <Checkbox
              style={styles.checkbox}
              value={isSelected}
              onValueChange={setSelection}
            />
            <Text className="text-xs">vote</Text> */}
          </View>
        </View>
      </View>
      <Divider gap={1} fullWidth={true} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  checkbox: {
    alignSelf: "center",
  },
  checkboxBase: {
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 3,
    borderWidth: 1,
    borderColor: "#5a6472",
    backgroundColor: "transparent",
  },
  checkboxChecked: {
    backgroundColor: "#5a6472",
  },
});
export default VoteItem;
