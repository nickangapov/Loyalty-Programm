import './RewardDialog.css';
import { mockRewards } from '../../../api/rewards';
import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { Context } from '../../../Context/Context';
import Minus from '../../../assets/ikons/minus.svg';

type DialogProps = {
    dialog: boolean,
    setDialog: (value: boolean) => void,
    successDialog: boolean,
    setSuccessDialog: (value: boolean) => void
}

export function RewardDialog({ setDialog, setSuccessDialog }: DialogProps) {
    const { 
        balance,
        setBalance,
        setApplications,
        setOperations,
        setHistory
    } = useContext(Context);

    const { id } = useParams();
    const reward = mockRewards.find((item) => item.id === Number(id));

    if (reward === undefined) {
        return (
            <h3 style={{ fontFamily: "Golos, sans-serif" }}>Награда не найдена</h3>
        )
    }
    const minus = balance - reward.price;

    function handleBuy() {
        if (reward === undefined) {
            return;
        }

        setBalance(prev => prev - reward.price)
        setDialog(false);
        setSuccessDialog(true);

        setApplications(prev => [{
            id: Date.now(),
            title: reward.title,
            descr: "Заявка на получение награды передана в платфopму",
            date: Date.now(),
            dateValue: new Date().toISOString(),
            isDone: "создана",
            status: "Активна"
        }, ...prev])

        setOperations(prev => [{
            id: Date.now(),
            title: reward.title,
            time: Date.now(),
            balls: -reward.price
        }, ...prev])

        setHistory(prev => [{
            id: crypto.randomUUID(),
            title: reward.title,
            createdAt: Date.now(),
            descr: "Операция программы лояльности",
            points: -reward.price
        }, ...prev])
    }

    return (
        <div className="dialog">
            <div className="dialog__kontent">
                <div className="dialog__header">
                    <h2 className="dialog__title">Подтверждение покупки</h2>
                    <button onClick={() => setDialog(false)} className="dialog__close">
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M0.500001 0.5L7.25 7.25M7.25 7.25L0.5 14M7.25 7.25L14 14M7.25 7.25L14 0.500001" stroke="#0C151D" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
                <div className="dialog__info-block">
                    <p className="dialog__text">Вы уверены, что хотите получить награду 
                        <b className="dialog__reward"> {reward?.title}</b>
                    ?</p>
                    <div className="dialog__info">
                        <div className="dialog__info-item">
                            <p>стоимость награды</p>
                            <p className="dialog__info-green">{reward?.price} баллов</p>
                        </div>
                        <div className="dialog__info-item">
                            <p>ваш текущий баланс</p>
                            <p className="dialog__info-blue">{balance} баллов</p>
                        </div>
                        <div className="dialog__info-after">
                            <b className="dialog__info-after-text">ваш баланс после покупки</b>
                            <b className="dialog__info-after-blue"> {minus} баллов</b>
                        </div>
                    </div>
                    <div className="dialog__info">
                        <div className="dialog__info-message">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.40625 13.3646V14.3542M9.40625 4.45833V10.3958M18.3125 9.40625C18.3125 14.325 14.325 18.3125 9.40625 18.3125C4.48746 18.3125 0.5 14.325 0.5 9.40625C0.5 4.48746 4.48746 0.5 9.40625 0.5C14.325 0.5 18.3125 4.48746 18.3125 9.40625Z" stroke="#767A7F" stroke-linecap="round"/>
                            </svg>
                            <span style={{ marginLeft: 8 }} className="dialog__info-text">После подтверждения будет 
                                создана заявка на получение награды.</span>
                        </div>
                    </div>
                </div>
                <div className="dialog__btns">
                    <button onClick={() => setDialog(false)} className="dialog__cancel">Отмена</button>
                    <button className="dialog__apply" onClick={handleBuy}>Подтвердить покупку</button>
                </div>
            </div>
        </div>
    )
}