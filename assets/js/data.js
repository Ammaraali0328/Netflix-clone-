const data = {
    hero: {
        id: 'hero-1',
        title: 'Stranger Things',
        description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.',
        image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop',
        logo: 'https://fontmeme.com/permalink/240108/8b3c3303798953182352516450635436.png', // Generated text logo
        rating: '98% Match',
        year: '2022',
        duration: '4 Seasons',
        genre: 'Sci-Fi TV',
        videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    },
    categories: [
        {
            id: 'watch-now',
            title: 'Free to Watch (Playable)',
            isLarge: true, // Make it standout
            movies: [
                { id: 'hero-1', title: 'Stranger Things', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop' },
                { id: 1, title: 'Inception', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=500&auto=format&fit=crop' },
                { id: 2, title: 'Interstellar', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop' },
                { id: 3, title: 'The Dark Knight', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cd4?w=500&auto=format&fit=crop' },
                { id: 4, title: 'Dune', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=500&auto=format&fit=crop' },
            ]
        },
        {
            id: 'trending',
            title: 'Trending Now',
            movies: [
                { id: 1, title: 'Inception', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=500&auto=format&fit=crop' },
                { id: 2, title: 'Interstellar', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop' },
                { id: 3, title: 'The Dark Knight', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cd4?w=500&auto=format&fit=crop' },
                { id: 4, title: 'Dune', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=500&auto=format&fit=crop' },
                { id: 5, title: 'Blade Runner', image: 'https://images.unsplash.com/photo-1596727147705-54a712802149?w=500&auto=format&fit=crop' },
                { id: 6, title: 'Avatar', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop' },
            ]
        },
        {
            id: 'originals',
            title: 'Netflix Originals',
            isLarge: true,
            movies: [
                { id: 7, title: 'The Witcher', image: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=500&auto=format&fit=crop' },
                { id: 8, title: 'Crown', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop' },
                { id: 9, title: 'Bridgerton', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&auto=format&fit=crop' },
                { id: 10, title: 'Ozark', image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&auto=format&fit=crop' },
                { id: 11, title: 'Squid Game', image: 'https://images.unsplash.com/photo-1517604931442-71053e68cc59?w=500&auto=format&fit=crop' },
                { id: 12, title: 'Dark', image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e63?w=500&auto=format&fit=crop' },
            ]
        },
        {
            id: 'action',
            title: 'Action Thrillers',
            movies: [
                { id: 13, title: 'Extraction', image: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=500&auto=format&fit=crop' },
                { id: 14, title: 'Red Notice', image: 'https://images.unsplash.com/photo-1550100136-e074fa714874?w=500&auto=format&fit=crop' },
                { id: 15, title: 'The Gray Man', image: 'https://images.unsplash.com/photo-1512149177596-f817c7ef5d4c?w=500&auto=format&fit=crop' },
                { id: 16, title: '6 Underground', image: 'https://images.unsplash.com/photo-1535025183041-0991a977e25b?w=500&auto=format&fit=crop' },
                { id: 17, title: 'Project Power', image: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=500&auto=format&fit=crop' },
                { id: 18, title: 'The Old Guard', image: 'https://images.unsplash.com/photo-1460881680858-30d872d5b530?w=500&auto=format&fit=crop' },
            ]
        },
        {
            id: 'scifi',
            title: 'Sci-Fi & Fantasy',
            movies: [
                { id: 19, title: 'Black Mirror', image: 'https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=500&auto=format&fit=crop' },
                { id: 20, title: 'Altered Carbon', image: 'https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?w=500&auto=format&fit=crop' },
                { id: 21, title: 'Love, Death & Robots', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop' },
                { id: 22, title: 'Lost in Space', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&auto=format&fit=crop' },
                { id: 23, title: 'Sense8', image: 'https://images.unsplash.com/photo-1506318137071-a8bcbf6d919d?w=500&auto=format&fit=crop' },
                { id: 24, title: 'Maniac', image: 'https://images.unsplash.com/photo-1484589065579-248aad0d8b13?w=500&auto=format&fit=crop' },
            ]
        }
    ]
};

// Export for module usage (if using ES6 modules) or global window object for simple script
window.netflixData = data;
