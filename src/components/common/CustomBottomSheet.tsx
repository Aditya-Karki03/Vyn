import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import React, { useMemo, useRef } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import ButtonElement from "./atoms/ButtonElement";

type Props = {
  children: React.ReactNode;
};

function CustomBottomSheet({ children }: Props) {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["50%", "70%"], []);

  return (
    <GestureHandlerRootView style={styles.gestureContainer}>
      <BottomSheet
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        enableOverDrag={false}
        // onChange={handleSheetChange}
      >
        <BottomSheetView style={styles.contentContainer}>
          {children}
        </BottomSheetView>
        <ButtonElement title="Continue" />
      </BottomSheet>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  gestureContainer: {
    flex: 1,

    // backgroundColor: "black",
  },
  contentContainer: {
    flex: 1,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default CustomBottomSheet;
