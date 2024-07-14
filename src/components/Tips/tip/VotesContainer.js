import moment from "moment/moment";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { duxRemoveTip } from "../../../store/features/tips/tipsSlice";
import { supabase } from "../../../utils/supabase";
import Divider from "../../Divider";
import ModalCreateVote from "./ModalCreateVote";
import VoteItem from "./VoteItem";

const removeInDb = async (id) => {
  const { data, error } = await supabase.rpc("tipDel", {
    match_id: id,
  });
  if (error) {
    console.error("Error fetching removeInDb:", error.message);
    return;
  }
};

const VotesContainer = ({ data, tipId }) => {
  const { finaltips } = data;
  const user = useSelector((state) => state.user.data);
  const dispatch = useDispatch();
  const [modalVoteVisible, setModalVoteVisible] = useState(false);

  const handleRemoveNewTip = () => {
    dispatch(duxRemoveTip(tipId));
    removeInDb(tipId);
  };

  return (
    <>
      <ModalCreateVote
        id={tipId}
        modalVisible={modalVoteVisible}
        setModalVisible={setModalVoteVisible}
      />
      <View className="p-2 flex flex-col gap-3 ">
        <View>
          <Text>Description</Text>
          <Text>{!!data.description ? data.description : "-"}</Text>
        </View>
        <View>
          <Text>Created</Text>
          <Text>
            {moment(data.createdate).local().format("DD. MM. YYYY HH:mm:ss")}
          </Text>
        </View>

        <Divider fullWidth gap={2} />
        <View>
          {!!finaltips.length &&
            finaltips.map((vote, index) => (
              <VoteItem key={index} data={vote} user={user} tipId={tipId} />
            ))}
        </View>

        <View className="flex flex-row gap-2">
          {user.name.trim() === "Michal" && (
            <TouchableOpacity onPress={handleRemoveNewTip}>
              <View className="border border-icons-on-critical-subdued-base p-2 rounded-md">
                <Text className="text-icons-on-critical-subdued-base">
                  Remove tip
                </Text>
              </View>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            onPress={() => setModalVoteVisible(!modalVoteVisible)}
          >
            <View className="border border-basic-base p-2 rounded-md">
              <Text>Add new vote</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

export default VotesContainer;
