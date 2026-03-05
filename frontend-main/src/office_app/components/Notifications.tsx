import React from 'react';
import { AppNotification } from '../types';
import { Bell, Check, Info, AlertTriangle, User } from 'lucide-react';
import { clsx } from 'clsx';

interface NotificationsProps {
  notifications: AppNotification[];
  onMarkAsRead: (id: string) => void;
}

export function Notifications({ notifications, onMarkAsRead }: NotificationsProps) {
  const getIcon = (category: string) => {
    switch(category) {
      case 'System': return AlertTriangle;
      case 'Student': return User;
      case 'Fee': return Info;
      case 'Faculty': return User;
      default: return Bell;
    }
  };

  const getColor = (category: string) => {
    switch(category) {
      case 'System': return 'bg-red-100 text-red-600';
      case 'Student': return 'bg-blue-100 text-blue-600';
      case 'Fee': return 'bg-yellow-100 text-yellow-600';
      case 'Faculty': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Notifications</h2>
          <p className="text-slate-500 text-sm">Stay updated with system alerts and activities.</p>
        </div>
        <button 
          onClick={() => notifications.forEach(n => !n.isRead && onMarkAsRead(n.id))}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Mark all as read
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 divide-y divide-slate-100">
        {notifications.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            No notifications to display.
          </div>
        ) : (
          notifications.map((notification) => {
            const Icon = getIcon(notification.category);
            return (
              <div 
                key={notification.id} 
                onClick={() => !notification.isRead && onMarkAsRead(notification.id)}
                className={clsx(
                  "p-6 flex items-start gap-4 transition-colors cursor-pointer",
                  notification.isRead ? "bg-white hover:bg-slate-50" : "bg-blue-50/50 hover:bg-blue-50"
                )}
              >
                <div className={clsx("p-2 rounded-lg shrink-0", getColor(notification.category))}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className={clsx(
                      "text-xs font-bold px-2 py-0.5 rounded-full",
                      getColor(notification.category)
                    )}>
                      {notification.category}
                    </span>
                    <span className="text-xs text-slate-400">{notification.timestamp}</span>
                  </div>
                  <p className={clsx("text-sm", notification.isRead ? "text-slate-600" : "text-slate-900 font-semibold")}>
                    {notification.message}
                  </p>
                </div>
                {!notification.isRead && (
                  <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2"></div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
