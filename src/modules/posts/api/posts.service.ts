import { useQuery } from '@tanstack/react-query';
import { gql, GraphQLClient } from 'graphql-request';
import { Note } from '../lib/note';
import { Post } from '../lib/post';
import { PostResponse } from '../lib/post-response';

const client = new GraphQLClient('https://gql.hashnode.com');
const POSTS_UNAVAILABLE_KEY = 'hashnode-posts-unavailable';

export const isPostsQueryUnavailable = () => window.localStorage.getItem(POSTS_UNAVAILABLE_KEY) === 'true';

/**
 * Retrieves blog publications on Hashnode.
 * @returns Posts from Hashnode.
 */
export const useGetPostsQuery = () => {
  return useQuery({
    queryKey: ['posts'],
    enabled: !isPostsQueryUnavailable(),
    retry: false,
    queryFn: async (): Promise<Post[]> => {
      try {
        const data: PostResponse = await client.request(gql`
          query Publication {
            publication(host: "blogs.namitoyokota.com") {
              posts(first: 30) {
                edges {
                  node {
                    slug
                    title
                    reactionCount
                    url
                    subtitle
                    publishedAt
                  }
                }
              }
            }
          }
        `);

        return data.publication.posts.edges.map((edge) => edge.node);
      } catch (error) {
        window.localStorage.setItem(POSTS_UNAVAILABLE_KEY, 'true');
        throw error;
      }
    },
  });
};

/**
 * Retrieves research notes in my GitHub repository.
 * @returns Notes from my API.
 */
export const useGetNotesQuery = () => {
  return useQuery({
    queryKey: ['notes'],
    queryFn: async (): Promise<Note[]> => {
      const response = await fetch('https://api.namitoyokota.com/notes.json');

      return response.json();
    },
  });
};
