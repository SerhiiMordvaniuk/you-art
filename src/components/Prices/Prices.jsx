import React from "react";
import s from "./Prices.module.css";
import { IoTimeOutline } from "react-icons/io5";
import useDeviceType from "../../Hooks/screenwidth";

const Prices = () => {
  const deviceType = useDeviceType();
  return (
    <div className="container" id="prices">
      <div className={s.wrapper}>
        <h3 className={s.title}>
          Онлайн <span className={s.accent}>живопис</span>
        </h3>
        <p className={s.text}>Групові заняття:</p>
        <div className={s.prices}>
          <div className={s.new_price1}>
            <div>
              <h4 className={s.monday}>Понеділок</h4>
              <div className={s.glow_card}>
                <div className={s.glow_card_content}>
                  <div className={s.monday_wrapper}>
                    <div className={s.young}>
                      <div className={s.time_wrapper}>
                        <IoTimeOutline className={s.icon} />
                        <p className={s.time}>16:00</p>
                      </div>
                      <div className={s.time_info}>
                        <p>Молодша група</p>
                        <p>5-6 років</p>
                      </div>
                    </div>
                    <div className={s.old}>
                      <div className={s.time_wrapper}>
                        <IoTimeOutline className={s.icon} />
                        <p className={s.time}>17:30</p>
                      </div>
                      <div className={s.time_info}>
                        <p>Старша група</p>
                        <p>7-14 років</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className={s.saturday}>Субота</h4>
              <div className={s.glow_card_blue}>
                <div className={s.glow_card_content}>
                  <div className={s.saturday_wrapper}>
                    <div className={s.young}>
                      <div className={s.time_wrapper}>
                        <IoTimeOutline className={s.saturday_icon} />
                        <p className={s.time}>10:00</p>
                      </div>
                      <div className={s.time_info}>
                        <p>Молодша група</p>
                        <p>6-9 років</p>
                      </div>
                    </div>
                    <div className={s.old}>
                      <div className={s.time_wrapper}>
                        <IoTimeOutline className={s.saturday_icon} />
                        <p className={s.time}>12:00</p>
                      </div>
                      <div className={s.time_info}>
                        <p>Старша група</p>
                        <p>10-14 років</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {deviceType == "mobile" ? (
          <div className={s.prices_wrapper}>
            <div className={s.individual_wrapper}>
              <p className={s.individual}>
                Разове заняття - <span className={s.price_accent}>350 грн</span>
              </p>
            </div>
            <div className={s.group_wrapper}>
              <p p className={s.group}>
                4 заняття - <span className={s.price_accent}>1000 грн</span>
              </p>
            </div>
          </div>
        ) : (
          <div className={s.prices_wrapper_desc}>
            <div className={s.individual_wrapper}>
              <p className={s.individual}>
                Разове заняття - <span className={s.price_accent}>350 грн</span>
              </p>
              <p p className={s.group}>
                4 заняття - <span className={s.price_accent}>1000 грн</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prices;
