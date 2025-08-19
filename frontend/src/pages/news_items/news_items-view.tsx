import React, { ReactElement, useEffect } from 'react';
import Head from 'next/head'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";
import {useAppDispatch, useAppSelector} from "../../stores/hooks";
import {useRouter} from "next/router";
import { fetch } from '../../stores/news_items/news_itemsSlice'
import dataFormatter from '../../helpers/dataFormatter';
import LayoutAuthenticated from "../../layouts/Authenticated";
import {getPageTitle} from "../../config";
import SectionTitleLineWithButton from "../../components/SectionTitleLineWithButton";
import SectionMain from "../../components/SectionMain";
import CardBox from "../../components/CardBox";
import BaseButton from "../../components/BaseButton";
import BaseDivider from "../../components/BaseDivider";
import {mdiChartTimelineVariant} from "@mdi/js";
import {SwitchField} from "../../components/SwitchField";
import FormField from "../../components/FormField";

const News_itemsView = () => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const { news_items } = useAppSelector((state) => state.news_items)

    const { id } = router.query;

    function removeLastCharacter(str) {
      console.log(str,`str`)
      return str.slice(0, -1);
    }

    useEffect(() => {
        dispatch(fetch({ id }));
    }, [dispatch, id]);

    return (
      <>
          <Head>
              <title>{getPageTitle('View news_items')}</title>
          </Head>
          <SectionMain>
            <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={removeLastCharacter('View news_items')} main>
                <BaseButton
                  color='info'
                  label='Edit'
                  href={`/news_items/news_items-edit/?id=${id}`}
                />
            </SectionTitleLineWithButton>
            <CardBox>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Title</p>
                    <p>{news_items?.title}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>URL</p>
                    <p>{news_items?.url}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Source</p>
                    <p>{news_items?.source}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>SourceType</p>
                    <p>{news_items?.source_type ?? 'No data'}</p>
                </div>

                <FormField label='PublishedAt'>
                    {news_items.published_at ? <DatePicker
                      dateFormat="yyyy-MM-dd hh:mm"
                      showTimeSelect
                      selected={news_items.published_at ?
                        new Date(
                          dayjs(news_items.published_at).format('YYYY-MM-DD hh:mm'),
                        ) : null
                      }
                      disabled
                    /> : <p>No PublishedAt</p>}
                </FormField>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Category</p>
                    <p>{news_items?.category ?? 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Priority</p>
                    <p>{news_items?.priority ?? 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>UrgencyReason</p>
                    <p>{news_items?.urgency_reason}</p>
                </div>

                <FormField label='Multi Text' hasTextareaHeight>
                  <textarea className={'w-full'} disabled value={news_items?.summary} />
                </FormField>

                <FormField label='Multi Text' hasTextareaHeight>
                  <textarea className={'w-full'} disabled value={news_items?.bullets} />
                </FormField>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Sentiment</p>
                    <p>{news_items?.sentiment ?? 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>ImpactScore</p>
                  <p>{news_items?.impact_score || 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Confidence</p>
                  <p>{news_items?.confidence || 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Language</p>
                    <p>{news_items?.language}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>TranslationNote</p>
                    <p>{news_items?.translation_note}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>DuplicatesClusterID</p>
                    <p>{news_items?.duplicates_cluster_id}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>organizations</p>

                        <p>{news_items?.organizations?.name ?? 'No data'}</p>

                </div>

                <BaseDivider />

                <BaseButton
                    color='info'
                    label='Back'
                    onClick={() => router.push('/news_items/news_items-list')}
                />
              </CardBox>
          </SectionMain>
      </>
    );
};

News_itemsView.getLayout = function getLayout(page: ReactElement) {
    return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
    )
}

export default News_itemsView;
