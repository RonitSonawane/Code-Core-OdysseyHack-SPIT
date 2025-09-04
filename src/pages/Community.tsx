import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, Search, TrendingUp, Users, Tag, 
  ThumbsUp, MessageSquare, Share2, Bookmark,
  PlusCircle, Hash, X, Image,
  Send, Menu, Circle as CircleIcon, SmilePlus, Reply
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { useAuth } from '@clerk/clerk-react';

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: string;
  topic: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  tags: string[];
  isLiked: boolean;
  isBookmarked: boolean;
}

interface Topic {
  name: string;
  count: number;
  icon: any;
}

interface NewPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (post: Partial<Post>) => void;
}

interface Channel {
  id: string;
  name: string;
  topic: string;
  description: string;
  members: number;
  isActive: boolean;
}

interface ChatReaction {
  emoji: string;
  count: number;
  users: string[];
}

interface ChatMessage {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: string;
  timestamp: string;
  channel: string;
  reactions?: ChatReaction[];
  isEdited?: boolean;
  replies?: ChatMessage[];
  attachments?: { type: 'image' | 'code' | 'link', content: string }[];
}

const NewPostModal: React.FC<NewPostModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [content, setContent] = useState('');
  const [topic, setTopic] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [currentTag, setCurrentTag] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      content,
      topic,
      tags,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isBookmarked: false
    });
    setContent('');
    setTopic('');
    setTags([]);
    onClose();
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentTag.trim()) {
      e.preventDefault();
      setTags([...tags, currentTag.trim()]);
      setCurrentTag('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Create New Post</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 p-2"
                    required
                  >
                    <option value="">Select a topic</option>
                    <option value="Data Structures">Data Structures</option>
                    <option value="Algorithms">Algorithms</option>
                    <option value="System Design">System Design</option>
                    <option value="Web Development">Web Development</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 p-2 min-h-[150px]"
                    placeholder="Share your thoughts..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm"
                      >
                        #{tag}
                        <button
                          type="button"
                          onClick={() => setTags(tags.filter((_, i) => i !== index))}
                          className="ml-2 text-green-600 hover:text-green-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={currentTag}
                    onChange={(e) => setCurrentTag(e.target.value)}
                    onKeyDown={handleAddTag}
                    className="w-full rounded-lg border border-gray-300 p-2"
                    placeholder="Add tags (press Enter)"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    Post
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ChatMessage: React.FC<{ 
  message: ChatMessage;
  onReact: (messageId: string, emoji: string) => void;
  onReply: (messageId: string) => void;
}> = ({ message, onReact, onReply }) => {
  const [showReactions, setShowReactions] = useState(false);

  return (
    <div className="group flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
      <img
        src={message.author.avatar}
        alt={message.author.name}
        className="w-8 h-8 rounded-full"
      />
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <span className="font-medium text-gray-900">{message.author.name}</span>
          <span className="text-xs text-gray-500">{message.timestamp}</span>
          {message.isEdited && (
            <span className="text-xs text-gray-400">(edited)</span>
          )}
        </div>
        <p className="text-gray-700 mt-1">{message.content}</p>
        
        {/* Attachments */}
        {message.attachments?.map((attachment, index) => (
          <div key={index} className="mt-2">
            {attachment.type === 'image' && (
              <img 
                src={attachment.content} 
                alt="Attachment" 
                className="max-w-sm rounded-lg border border-gray-200"
              />
            )}
            {attachment.type === 'code' && (
              <pre className="bg-gray-800 text-white p-3 rounded-lg text-sm overflow-x-auto">
                <code>{attachment.content}</code>
              </pre>
            )}
            {attachment.type === 'link' && (
              <a 
                href={attachment.content}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {attachment.content}
              </a>
            )}
          </div>
        ))}

        {/* Reactions */}
        {message.reactions && message.reactions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {message.reactions.map((reaction, index) => (
              <button
                key={index}
                onClick={() => onReact(message.id, reaction.emoji)}
                className={`px-2 py-1 rounded-full text-xs flex items-center space-x-1
                  ${reaction.users.includes('currentUser') 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                  } hover:bg-green-100`}
              >
                <span>{reaction.emoji}</span>
                <span>{reaction.count}</span>
              </button>
            ))}
          </div>
        )}

        {/* Replies */}
        {message.replies && message.replies.length > 0 && (
          <div className="mt-2 pl-4 border-l-2 border-gray-200">
            {message.replies.map((reply) => (
              <ChatMessage 
                key={reply.id} 
                message={reply} 
                onReact={onReact}
                onReply={onReply}
              />
            ))}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-2">
        <button
          onClick={() => setShowReactions(!showReactions)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <SmilePlus className="w-4 h-4 text-gray-500" />
        </button>
        <button
          onClick={() => onReply(message.id)}
          className="p-1 hover:bg-gray-100 rounded"
        >
          <Reply className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Reaction picker */}
      {showReactions && (
        <div className="absolute mt-8 bg-white shadow-lg rounded-lg p-2 flex space-x-2">
          {['👍', '❤️', '😄', '🎉', '🤔', '👀'].map((emoji) => (
            <button
              key={emoji}
              onClick={() => {
                onReact(message.id, emoji);
                setShowReactions(false);
              }}
              className="hover:bg-gray-100 p-1 rounded"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ChatRoom: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [selectedChannel, setSelectedChannel] = useState<string>('dsa');
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState<{[key: string]: boolean}>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const channels: Channel[] = [
    {
      id: 'dsa',
      name: 'DSA Discussion',
      topic: 'Data Structures & Algorithms',
      description: 'Discuss DSA problems and solutions',
      members: 156,
      isActive: true
    },
    {
      id: 'web',
      name: 'Web Development',
      topic: 'Frontend & Backend',
      description: 'Talk about web technologies',
      members: 234,
      isActive: true
    },
    {
      id: 'system-design',
      name: 'System Design',
      topic: 'Architecture & Scalability',
      description: 'Discuss system design concepts',
      members: 89,
      isActive: true
    },
    {
      id: 'interview-prep',
      name: 'Interview Prep',
      topic: 'Job Interviews',
      description: 'Prepare for technical interviews',
      members: 312,
      isActive: true
    }
  ];

  const [messages] = useState<ChatMessage[]>([
    {
      id: '1',
      author: {
        name: 'Sarah Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        role: 'Developer'
      },
      content: 'Has anyone implemented a Trie data structure for autocomplete? Looking for optimization tips.',
      timestamp: '2 min ago',
      channel: 'dsa'
    },
    {
      id: '2',
      author: {
        name: 'Mike Ross',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
        role: 'Senior Dev'
      },
      content: 'I recently used a Trie for a search feature. The key is to implement node compression for memory optimization.',
      timestamp: '1 min ago',
      channel: 'dsa'
    },
    {
      id: '3',
      author: {
        name: 'Emily Wang',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        role: 'Tech Lead'
      },
      content: 'What\'s everyone\'s thought on microservices vs monolith for a startup?',
      timestamp: '5 min ago',
      channel: 'system-design'
    },
    {
      id: '4',
      author: {
        name: 'David Kim',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
        role: 'Full Stack'
      },
      content: 'Start with a well-structured monolith. You can break it into microservices when you have clear boundaries.',
      timestamp: '3 min ago',
      channel: 'system-design'
    }
  ]);

  const filteredMessages = messages.filter(msg => msg.channel === selectedChannel);
  const currentChannel = channels.find(c => c.id === selectedChannel);

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [filteredMessages]);

  // Simulate typing indicators
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(prev => ({
        ...prev,
        [selectedChannel]: Math.random() > 0.7
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedChannel]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    const newMessage: ChatMessage = {
      id: String(Date.now()),
      author: {
        name: user?.fullName || 'You',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`,
        role: 'Member'
      },
      content: message,
      timestamp: 'Just now',
      channel: selectedChannel
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');
    scrollToBottom();
    toast.success('Message sent!');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newMessage: ChatMessage = {
            id: String(Date.now()),
            author: {
              name: user?.fullName || 'You',
              avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`,
              role: 'Member'
            },
            content: '',
            timestamp: 'Just now',
            channel: selectedChannel,
            attachments: [{
              type: 'image',
              content: e.target?.result as string
            }]
          };
          setMessages(prev => [...prev, newMessage]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-white z-50 flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="font-bold text-lg">Channels</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1">
          {channels.map((channel) => (
            <button
              key={channel.id}
              onClick={() => setSelectedChannel(channel.id)}
              className={`w-full text-left p-3 flex items-center space-x-2 hover:bg-gray-50 ${
                selectedChannel === channel.id ? 'bg-green-50 text-green-600' : 'text-gray-700'
              }`}
            >
              <Hash className="w-5 h-5" />
              <div>
                <div className="font-medium">{channel.name}</div>
                <div className="text-xs text-gray-500">{channel.members} members</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div 
        className="flex-1 flex flex-col"
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        {/* Channel Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg flex items-center">
              <Hash className="w-5 h-5 mr-2" />
              {currentChannel?.name}
            </h3>
            <p className="text-sm text-gray-500">{currentChannel?.description}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <CircleIcon className="w-2 h-2 text-green-500 mr-2" />
              <span className="text-sm text-gray-600">
                {currentChannel?.members} online
              </span>
            </div>
            <Menu className="w-5 h-5 text-gray-500 cursor-pointer" />
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredMessages.map((message) => (
            <ChatMessage 
              key={message.id} 
              message={message}
              onReact={(messageId, emoji) => {
                // Handle reaction
                toast.success(`Added ${emoji} reaction`);
              }}
              onReply={(messageId) => {
                // Handle reply
                setMessage(`@${message.author.name} `);
              }}
            />
          ))}
          <div ref={messagesEndRef} />
          
          {/* Typing indicator */}
          {isTyping[selectedChannel] && (
            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
              </div>
              <span>Someone is typing...</span>
            </div>
          )}
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
            >
              <Image className="w-5 h-5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
            />
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
            >
              <SmilePlus className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Message #${currentChannel?.name}`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none 
                focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>

        {/* Drag overlay */}
        {isDragging && (
          <div className="absolute inset-0 bg-green-500/10 border-2 border-green-500 border-dashed 
            rounded-lg flex items-center justify-center">
            <p className="text-green-600 text-lg font-medium">Drop files to upload</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function Community() {
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const { user } = useAuth();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const trendingTopics: Topic[] = [
    { name: 'React', count: 234, icon: MessageCircle },
    { name: 'Data Structures', count: 189, icon: Hash },
    { name: 'System Design', count: 145, icon: Users },
    { name: 'JavaScript', count: 123, icon: Tag },
  ];

  const morePosts: Post[] = [
    {
      id: '2',
      author: {
        name: 'Emily Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
        role: 'Frontend Developer'
      },
      content: 'Just finished implementing a custom hook for infinite scrolling in React. Here\'s a quick tip: use IntersectionObserver for better performance!',
      topic: 'Web Development',
      likes: 89,
      comments: 15,
      shares: 12,
      timestamp: '4h ago',
      tags: ['React', 'JavaScript', 'Performance'],
      isLiked: false,
      isBookmarked: false
    },
    {
      id: '3',
      author: {
        name: 'David Park',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
        role: 'System Architect'
      },
      content: 'Thoughts on using Redis as a caching layer vs. Memcached? Working on scaling our API and looking for insights.',
      topic: 'System Design',
      likes: 156,
      comments: 34,
      shares: 8,
      timestamp: '6h ago',
      tags: ['Redis', 'Caching', 'Scalability'],
      isLiked: false,
      isBookmarked: false
    }
  ];

  const [posts, setPosts] = useState<Post[]>([...morePosts, /* existing posts */]);

  const handleNewPost = (newPost: Partial<Post>) => {
    const post: Post = {
      id: String(posts.length + 1),
      author: {
        name: user?.fullName || 'Anonymous',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`,
        role: 'Member'
      },
      ...newPost as any
    };
    setPosts([post, ...posts]);
    toast.success('Post created successfully!');
  };

  const filteredPosts = posts
    .filter(post => {
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        return (
          post.content.toLowerCase().includes(searchLower) ||
          post.topic.toLowerCase().includes(searchLower) ||
          post.tags.some(tag => tag.toLowerCase().includes(searchLower))
        );
      }
      if (selectedTopic) {
        return post.topic === selectedTopic;
      }
      return true;
    })
    .sort((a, b) => {
      if (activeTab === 'trending') {
        return (b.likes + b.comments * 2) - (a.likes + a.comments * 2);
      }
      // 'latest' tab
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newLikes = post.isLiked ? post.likes - 1 : post.likes + 1;
        return { ...post, likes: newLikes, isLiked: !post.isLiked };
      }
      return post;
    }));
  };

  const handleBookmark = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, isBookmarked: !post.isBookmarked };
      }
      return post;
    }));
    toast.success('Post saved to bookmarks');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Community</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsChatOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg 
                hover:bg-gray-200 transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Open Chat</span>
            </button>
            <button
              onClick={() => setIsNewPostModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg 
                hover:bg-green-600 transition-colors"
            >
              <PlusCircle className="w-5 h-5" />
              <span>New Post</span>
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setActiveTab('trending')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'trending'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <TrendingUp className="w-5 h-5 inline-block mr-2" />
              Trending
            </button>
            <button
              onClick={() => setActiveTab('latest')}
              className={`px-4 py-2 rounded-lg ${
                activeTab === 'latest'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <MessageCircle className="w-5 h-5 inline-block mr-2" />
              Latest
            </button>
          </div>
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 bg-white border border-gray-300 rounded-lg focus:outline-none 
                focus:ring-2 focus:ring-green-500"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Posts */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg shadow-sm p-6"
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="ml-3">
                      <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
                      <p className="text-sm text-gray-500">{post.author.role} · {post.timestamp}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{post.content}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-gray-500">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 ${
                        post.isLiked ? 'text-green-500' : ''
                      }`}
                    >
                      <ThumbsUp className="w-5 h-5" />
                      <span>{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5" />
                      <span>{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2">
                      <Share2 className="w-5 h-5" />
                      <span>{post.shares}</span>
                    </button>
                    <button
                      onClick={() => handleBookmark(post.id)}
                      className={`${post.isBookmarked ? 'text-green-500' : ''}`}
                    >
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending Topics</h2>
              <div className="space-y-4">
                {trendingTopics.map((topic) => (
                  <div
                    key={topic.name}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg 
                      transition-colors cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <topic.icon className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{topic.name}</span>
                    </div>
                    <span className="text-gray-500 text-sm">{topic.count} posts</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Users */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Users</h2>
              <div className="flex -space-x-2 overflow-hidden">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i}`}
                    alt={`User ${i}`}
                  />
                ))}
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 
                  text-gray-600 text-sm font-medium">
                  +8
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      <NewPostModal
        isOpen={isNewPostModalOpen}
        onClose={() => setIsNewPostModalOpen(false)}
        onSubmit={handleNewPost}
      />

      {/* Chat Room Modal */}
      {isChatOpen && <ChatRoom onClose={() => setIsChatOpen(false)} />}
    </div>
  );
} 