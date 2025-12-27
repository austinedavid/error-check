import { MainClient } from "./post.ui.client";
import { ServerComp } from "./post.ui.server";

const PostFeature = () => {
  return (
    <div className=" flex">
      <ServerComp />
      <MainClient />
    </div>
  );
};

export default PostFeature;
