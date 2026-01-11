import { twitterApi } from '../core/api/twitter-api';
import { PostMapper } from '../infraestructure/mappers/post.mapper';
import { Post } from '../types/post';

export const getPostFeed = async (): Promise<Post[]> => {
  try {
    const { data } = await twitterApi.get('/posts');
    
    const apiPosts = data['hydra:member'] || [];
    
    return apiPosts.map( PostMapper.fromApiToEntity );
  } catch (error) {
    console.error("Error fetching feed:", error);
    return [];
  }
};