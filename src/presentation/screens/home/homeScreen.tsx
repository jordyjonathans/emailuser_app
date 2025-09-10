import { useQuery } from "@core/hooks/query";
import HomeScreenUI from "./homeScreenUI";
import { ModuleKeys, SubModuleKeys } from "@core/utils/helper";
import { UserUseCase } from "@domain/usecases/userUseCase";
import { User } from "@data/models/user";
import { SafeAreaView } from "react-native-safe-area-context";
import { container } from "tsyringe";
import { UserRepository } from "@data/repositories/userRepository";

function HomeScreen() {
  const userUseCase = container.resolve(UserUseCase);
  const { data = null, isFetching } = useQuery<User[]>(
    [ModuleKeys.MAIN, SubModuleKeys.MAIN.USER, "LIST"],
    () => userUseCase.getUsers()
  );

  return (
    <SafeAreaView edges={["bottom", "right", "left"]}>
      <HomeScreenUI
        isFetching={isFetching}
        userList={data || []}
      ></HomeScreenUI>
    </SafeAreaView>
  );
}
export default HomeScreen;
