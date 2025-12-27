import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
interface IPost {
  title: string;
}
export const usePostData = () => {
  const queryClient = useQueryClient();

  const makePost = useMutation({
    mutationKey: ["make-post"],
    mutationFn: async (payload: { title: string }) => {
      const response = await fetch("/api/post", {
        method: "POST",
        body: JSON.stringify({ title: payload.title }),
      });
      return response;
    },
    onSuccess: async (data) => {
      const body = await data.json();
      if (data.ok) {
        return queryClient.invalidateQueries({ queryKey: ["get-all-post"] });
      }
      alert("something went wrong");
    },
  });

  const {
    data: postdata,
    isLoading: postloading,
    isError: postError,
  } = useQuery<IPost[]>({
    queryKey: ["get-all-post"],
    queryFn: async () => {
      const response = await fetch("/api/post");
      const result = await response.json();
      return result;
    },
  });

  return { makePost, postdata, postloading, postError };
};
