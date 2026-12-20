import './TaskPageDialog.css';
import Confirm from '../../assets/ikons/confirm.svg';
import Close from '../../assets/ikons/close.svg';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { Context } from '../../Context/Context';

export function TaskPageSuccess() {
    const { setSuccess } = useContext(Context)

    return (
        <div className="taskdialog__block">
            <div className="taskdialog__kontent">
                <button onClick={() => setSuccess(false)} className='dialog__close taskpage__close'>
                    <img src={Close} />
                </button>
                <img src={Confirm} width={46} height={46} />
                <div className="taskblock__descr">
                    <h3 className="taskdialog__title">Заявка успешно оформлена</h3>
                    <p className="taskdialog__text">
                        Ваша заявка на участие в задании успешно оформлена!
                    </p>
                </div>
                <Link to="/loyalty/applications" className='taskdialog__confirmBtn'>Перейти к истории активностей</Link>
            </div>
        </div>
    )
}
