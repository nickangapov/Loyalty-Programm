import './SuccessDialog.css';
import ConfirmIkon from '../../../assets/ikons/confirm.svg';
import { Link } from 'react-router-dom';

type SuccessDialogProps = {
    successDialog: boolean,
    setSuccessDialog: (value: boolean) => void
}

export function SuccessDialog({ setSuccessDialog }: SuccessDialogProps) {
    console.log('Текущий путь:', location.pathname);
    return (
        <div className="success__dialog">
            <div className="success__dialog-kontent">
                <button onClick={() => setSuccessDialog(false)} className="successDialog__close">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.500001 0.5L7.25 7.25M7.25 7.25L0.5 14M7.25 7.25L14 14M7.25 7.25L14 0.500001" stroke="#0C151D" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <div className="success__dialog-text">
                    <img src={ConfirmIkon} className='confirm__ikon' />
                    <h2 className="dialog__title">Заявка успешно оформлена</h2>
                    <p className="dialog__text-success">Вы успешно оформили заявку на получение награды. Следаите за статусом в разделе 
                        <b className="dialog__reward"> «История заявок».</b></p>
                </div>
                <div className="success__dialog-btn">
                    <Link 
                        to={"/loyalty/applications"} 
                        className="reward__btn success__btn">
                        Перейти к истории заявок
                    </Link>
                </div>
            </div>
        </div>
    )
}