import React, { useEffect, useState, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { twitterApi } from '@/core/api/twitter-api'; 
import { PostMapper } from '@/infraestructure/mappers/post.mapper';
import { Post } from '@/types/post';
import VerticalPost from '@/core/actions/posts/VerticalPost'; 

const FeedScreen = () => {
  const [postList, setPostList] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [isLastPage, setIsLastPage] = useState(false);
  const loading = useRef(false);

  const fetchPosts = async (pageToLoad: number) => {
    if (loading.current || isLastPage) return;
    
    loading.current = true;
    try {

      const response = await twitterApi.get(`/posts?page=${pageToLoad}&itemsPerPage=20`);
      const rawPosts = response.data['hydra:member'] ?? (Array.isArray(response.data) ? response.data : []);
      
      if (rawPosts.length === 0) {
        setIsLastPage(true);
      } else {
        const mappedPosts = rawPosts.map(PostMapper.fromApiToEntity);

        setPostList(prev => pageToLoad === 1 ? mappedPosts : [...prev, ...mappedPosts]);
        setPage(pageToLoad);
      }
    } catch (error) {
      console.error("Error al cargar posts:", error);
    } finally {
      loading.current = false;
    }
  };

  useEffect(() => {
    fetchPosts(1);
  }, []);

  return (
    <SafeAreaView edges={['left', 'right']} className="flex-1 bg-quaternary">
      <VerticalPost 
        posts={postList} 
        className="flex-1"
        loadNextPage={() => fetchPosts(page + 1)} 
      />
    </SafeAreaView>
  );
};

export default FeedScreen;