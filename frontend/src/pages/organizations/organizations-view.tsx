import React, { ReactElement, useEffect } from 'react';
import Head from 'next/head'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";
import {useAppDispatch, useAppSelector} from "../../stores/hooks";
import {useRouter} from "next/router";
import { fetch } from '../../stores/organizations/organizationsSlice'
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

const OrganizationsView = () => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const { organizations } = useAppSelector((state) => state.organizations)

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
              <title>{getPageTitle('View organizations')}</title>
          </Head>
          <SectionMain>
            <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={removeLastCharacter('View organizations')} main>
                <BaseButton
                  color='info'
                  label='Edit'
                  href={`/organizations/organizations-edit/?id=${id}`}
                />
            </SectionTitleLineWithButton>
            <CardBox>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Name</p>
                    <p>{organizations?.name}</p>
                </div>

                <>
                    <p className={'block font-bold mb-2'}>Users Organizations</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>

                                <th>First Name</th>

                                <th>Last Name</th>

                                <th>Phone Number</th>

                                <th>E-Mail</th>

                                <th>Disabled</th>

                            </tr>
                            </thead>
                            <tbody>
                            {organizations.users_organizations && Array.isArray(organizations.users_organizations) &&
                              organizations.users_organizations.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/users/users-view/?id=${item.id}`)}>

                                    <td data-label="firstName">
                                        { item.firstName }
                                    </td>

                                    <td data-label="lastName">
                                        { item.lastName }
                                    </td>

                                    <td data-label="phoneNumber">
                                        { item.phoneNumber }
                                    </td>

                                    <td data-label="email">
                                        { item.email }
                                    </td>

                                    <td data-label="disabled">
                                        { dataFormatter.booleanFormatter(item.disabled) }
                                    </td>

                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!organizations?.users_organizations?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>

                <>
                    <p className={'block font-bold mb-2'}>News_items organizations</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>

                                <th>Title</th>

                                <th>URL</th>

                                <th>Source</th>

                                <th>SourceType</th>

                                <th>PublishedAt</th>

                                <th>Category</th>

                                <th>Priority</th>

                                <th>UrgencyReason</th>

                                <th>Summary</th>

                                <th>Bullets</th>

                                <th>Sentiment</th>

                                <th>ImpactScore</th>

                                <th>Confidence</th>

                                <th>Language</th>

                                <th>TranslationNote</th>

                                <th>DuplicatesClusterID</th>

                            </tr>
                            </thead>
                            <tbody>
                            {organizations.news_items_organizations && Array.isArray(organizations.news_items_organizations) &&
                              organizations.news_items_organizations.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/news_items/news_items-view/?id=${item.id}`)}>

                                    <td data-label="title">
                                        { item.title }
                                    </td>

                                    <td data-label="url">
                                        { item.url }
                                    </td>

                                    <td data-label="source">
                                        { item.source }
                                    </td>

                                    <td data-label="source_type">
                                        { item.source_type }
                                    </td>

                                    <td data-label="published_at">
                                        { dataFormatter.dateTimeFormatter(item.published_at) }
                                    </td>

                                    <td data-label="category">
                                        { item.category }
                                    </td>

                                    <td data-label="priority">
                                        { item.priority }
                                    </td>

                                    <td data-label="urgency_reason">
                                        { item.urgency_reason }
                                    </td>

                                    <td data-label="summary">
                                        { item.summary }
                                    </td>

                                    <td data-label="bullets">
                                        { item.bullets }
                                    </td>

                                    <td data-label="sentiment">
                                        { item.sentiment }
                                    </td>

                                    <td data-label="impact_score">
                                        { item.impact_score }
                                    </td>

                                    <td data-label="confidence">
                                        { item.confidence }
                                    </td>

                                    <td data-label="language">
                                        { item.language }
                                    </td>

                                    <td data-label="translation_note">
                                        { item.translation_note }
                                    </td>

                                    <td data-label="duplicates_cluster_id">
                                        { item.duplicates_cluster_id }
                                    </td>

                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!organizations?.news_items_organizations?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>

                <>
                    <p className={'block font-bold mb-2'}>Raw_sources organizations</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>

                                <th>SourceName</th>

                                <th>URL</th>

                                <th>PublishedAt</th>

                            </tr>
                            </thead>
                            <tbody>
                            {organizations.raw_sources_organizations && Array.isArray(organizations.raw_sources_organizations) &&
                              organizations.raw_sources_organizations.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/raw_sources/raw_sources-view/?id=${item.id}`)}>

                                    <td data-label="source_name">
                                        { item.source_name }
                                    </td>

                                    <td data-label="url">
                                        { item.url }
                                    </td>

                                    <td data-label="published_at">
                                        { dataFormatter.dateTimeFormatter(item.published_at) }
                                    </td>

                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!organizations?.raw_sources_organizations?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>

                <>
                    <p className={'block font-bold mb-2'}>Tickers organizations</p>
                    <CardBox
                      className='mb-6 border border-gray-300 rounded overflow-hidden'
                      hasTable
                    >
                        <div className='overflow-x-auto'>
                            <table>
                            <thead>
                            <tr>

                                <th>Symbol</th>

                                <th>Name</th>

                            </tr>
                            </thead>
                            <tbody>
                            {organizations.tickers_organizations && Array.isArray(organizations.tickers_organizations) &&
                              organizations.tickers_organizations.map((item: any) => (
                                <tr key={item.id} onClick={() => router.push(`/tickers/tickers-view/?id=${item.id}`)}>

                                    <td data-label="symbol">
                                        { item.symbol }
                                    </td>

                                    <td data-label="name">
                                        { item.name }
                                    </td>

                                </tr>
                              ))}
                            </tbody>
                        </table>
                        </div>
                        {!organizations?.tickers_organizations?.length && <div className={'text-center py-4'}>No data</div>}
                    </CardBox>
                </>

                <BaseDivider />

                <BaseButton
                    color='info'
                    label='Back'
                    onClick={() => router.push('/organizations/organizations-list')}
                />
              </CardBox>
          </SectionMain>
      </>
    );
};

OrganizationsView.getLayout = function getLayout(page: ReactElement) {
    return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
    )
}

export default OrganizationsView;
