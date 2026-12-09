export default function ChatPage({ role, roleKey, ChatPanel }) {
      return (
        <ChatPanel role={role} roleKey={roleKey} fullPage={true} />
      );
}
