'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import useSWR from 'swr';
import axios from 'axios'; // 🚀 Added Axios for HTTP network requests

import { Room } from '@/models/room';
import Search from '@/components/Search/Search';
import RoomCard from '@/components/RoomCard/RoomCard';

const Rooms = () => {
  const [roomTypeFilter, setRoomTypeFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const searchParams = useSearchParams();

  // 1. Fix: Sync local state whenever URL search parameters change dynamically
  useEffect(() => {
    const queryParam = searchParams.get('searchQuery');
    const typeParam = searchParams.get('roomType');

    // Default back to an empty string if the query parameter is omitted or empty
    setRoomTypeFilter(typeParam || '');
    setSearchQuery(queryParam || '');
  }, [searchParams]);

  // 🚀 Updated: Fetch data via HTTP from the local API route handler instead of the direct Sanity SDK
  async function fetchData() {
    const { data } = await axios.get<Room[]>('/api/hotelRooms');
    return data;
  }

  // 🚀 Updated: Sync the SWR cache key to the real internal API URL path
  const { data, error, isLoading } = useSWR('/api/hotelRooms', fetchData);

  if (error) throw new Error('Cannot fetch data');
  
  // 2. Fix: Ensure that a blank/empty data array is not treated as a network error
  if (!data && !isLoading) {
    throw new Error('Cannot fetch data');
  }

  const filterRooms = (rooms: Room[]) => {
    return rooms.filter(room => {
      // Safely check for valid room schema structure
      const roomType = room.type || '';
      const roomName = room.name || '';

      // Apply room type filter
      if (
        roomTypeFilter &&
        roomTypeFilter.toLowerCase() !== 'all' &&
        roomType.toLowerCase() !== roomTypeFilter.toLowerCase()
      ) {
        return false;
      }

      // Apply search query filter safely
      if (
        searchQuery &&
        !roomName.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  };

  // Safe fallback to an empty array to prevent filtering undefined crashes
  const filteredRooms = filterRooms(data || []);

  return (
    <div className='container mx-auto pt-10'>
      <Search
        roomTypeFilter={roomTypeFilter}
        searchQuery={searchQuery}
        setRoomTypeFilter={setRoomTypeFilter}
        setSearchQuery={setSearchQuery}
      />

      <div className='flex mt-20 justify-between flex-wrap'>
        {filteredRooms.length > 0 ? (
          filteredRooms.map(room => (
            <RoomCard key={room._id} room={room} />
          ))
        ) : (
          <div className="w-full text-center py-10 text-gray-500">
            No rooms found matching your search criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Rooms;