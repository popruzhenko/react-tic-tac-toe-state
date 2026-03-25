import type { PlayerID } from "../app/types/types"

import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../app/store/store'
import { useEffect, useState, useRef } from "react";
import { setMessage } from "../features/chatSlice";

interface PlayerProps {
    id: PlayerID,
}

export const Chat = (player: PlayerProps) => {
    const { messageStore } = useSelector((state: RootState) => state.chat);
    const { whoAreRole } = useSelector((state: RootState) => state.ticTacToe);
    const dispatch = useDispatch<AppDispatch>();
    const id = player.id;

    const [inputMessage, setInputMessage] = useState<string>('');

    const handlerSendMessage = () => {
        if(inputMessage.trim() !== '') {
            const sendingMessage = {id: id, message: inputMessage.trim(), time: new Date().toString()} 
            dispatch(setMessage(sendingMessage));
            setInputMessage('');
        }
    }


    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handlerSendMessage();
        }
    }


    const chatEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messageStore])



    return (
        <div className="chat">
            <div className="chat-header">
                <div className={whoAreRole[id] !== null  ? `player-icon icon-${whoAreRole[id]}` : 'player-icon'}></div>
                <h6 className="player-name">{id === 'one' ? 'Player 1' : 'Player 2'}</h6>
            </div>
            <div className="message-form-block">
                <div className="message-history-block">
                    <div  className="message-history">
                        {messageStore.map((message) => (
                            <div key={message.time.toString()} className={id === message.id ? "message my" : 'message opponent'}> 
                                <div className='message-text'>{message.message}</div>
                                <div className="sending-time">{new Date(message.time).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</div>
                            </div>
                        ))}
                        <div ref={chatEndRef}></div>
                    </div>                        
                </div>
                <div className="input">
                    <input type="text" placeholder="Message" id={'input_' + id} value={inputMessage} onKeyDown={handleKeyDown} onChange={e => setInputMessage(e.target.value)}/> 
                    <button className="send-message-button" onClick={handlerSendMessage} ></button>
                </div>
            </div>
        </div>
    );
}