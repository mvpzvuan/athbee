import { mdiChartTimelineVariant } from '@mdi/js'
import Head from 'next/head'
import React, { ReactElement } from 'react'
import CardBox from '../../components/CardBox'
import LayoutAuthenticated from '../../layouts/Authenticated'
import SectionMain from '../../components/SectionMain'
import SectionTitleLineWithButton from '../../components/SectionTitleLineWithButton'
import { getPageTitle } from '../../config'

import { Field, Form, Formik } from 'formik'
import FormField from '../../components/FormField'
import BaseDivider from '../../components/BaseDivider'
import BaseButtons from '../../components/BaseButtons'
import BaseButton from '../../components/BaseButton'
import FormCheckRadio from '../../components/FormCheckRadio'
import FormCheckRadioGroup from '../../components/FormCheckRadioGroup'
import { SwitchField } from '../../components/SwitchField'

import { SelectField } from '../../components/SelectField'
import {RichTextField} from "../../components/RichTextField";

import { create } from '../../stores/news_items/news_itemsSlice'
import { useAppDispatch } from '../../stores/hooks'
import { useRouter } from 'next/router'

const initialValues = {

    title: '',

    url: '',

    source: '',

    source_type: 'marketaux',

    published_at: '',

    category: 'CentralBank',

    priority: 'High',

    urgency_reason: '',

    summary: '',

    bullets: '',

    sentiment: 'positive',

    impact_score: '',

    confidence: '',

    language: '',

    translation_note: '',

    duplicates_cluster_id: '',

    organizations: '',

}

const News_itemsNew = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const handleSubmit = async (data) => {
    await dispatch(create(data))
    await router.push('/news_items/news_items-list')
  }
  return (
    <>
      <Head>
        <title>{getPageTitle('New Item')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title="New Item" main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            initialValues={
                initialValues
            }
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>

  <FormField
      label="Title"
  >
      <Field
          name="title"
          placeholder="Title"
      />
  </FormField>

  <FormField
      label="URL"
  >
      <Field
          name="url"
          placeholder="URL"
      />
  </FormField>

  <FormField
      label="Source"
  >
      <Field
          name="source"
          placeholder="Source"
      />
  </FormField>

  <FormField label="SourceType" labelFor="source_type">
      <Field name="source_type" id="source_type" component="select">

        <option value="marketaux">marketaux</option>

        <option value="gnews">gnews</option>

        <option value="rss">rss</option>

      </Field>
  </FormField>

  <FormField
      label="PublishedAt"
  >
      <Field
          type="datetime-local"
          name="published_at"
          placeholder="PublishedAt"
      />
  </FormField>

  <FormField label="Category" labelFor="category">
      <Field name="category" id="category" component="select">

        <option value="CentralBank">CentralBank</option>

        <option value="Earnings">Earnings</option>

        <option value="Macro">Macro</option>

        <option value="Company">Company</option>

        <option value="Markets">Markets</option>

        <option value="Policy">Policy</option>

        <option value="Other">Other</option>

      </Field>
  </FormField>

  <FormField label="Priority" labelFor="priority">
      <Field name="priority" id="priority" component="select">

        <option value="High">High</option>

        <option value="Medium">Medium</option>

        <option value="Low">Low</option>

      </Field>
  </FormField>

  <FormField
      label="UrgencyReason"
  >
      <Field
          name="urgency_reason"
          placeholder="UrgencyReason"
      />
  </FormField>

    <FormField label="Summary" hasTextareaHeight>
        <Field name="summary" as="textarea" placeholder="Summary" />
    </FormField>

    <FormField label="Bullets" hasTextareaHeight>
        <Field name="bullets" as="textarea" placeholder="Bullets" />
    </FormField>

  <FormField label="Sentiment" labelFor="sentiment">
      <Field name="sentiment" id="sentiment" component="select">

        <option value="positive">positive</option>

        <option value="negative">negative</option>

        <option value="neutral">neutral</option>

      </Field>
  </FormField>

    <FormField
        label="ImpactScore"
    >
        <Field
            type="number"
            name="impact_score"
            placeholder="ImpactScore"
        />
    </FormField>

    <FormField
        label="Confidence"
    >
        <Field
            type="number"
            name="confidence"
            placeholder="Confidence"
        />
    </FormField>

  <FormField
      label="Language"
  >
      <Field
          name="language"
          placeholder="Language"
      />
  </FormField>

  <FormField
      label="TranslationNote"
  >
      <Field
          name="translation_note"
          placeholder="TranslationNote"
      />
  </FormField>

  <FormField
      label="DuplicatesClusterID"
  >
      <Field
          name="duplicates_cluster_id"
          placeholder="DuplicatesClusterID"
      />
  </FormField>

  <FormField label="organizations" labelFor="organizations">
      <Field name="organizations" id="organizations" component={SelectField} options={[]} itemRef={'organizations'}></Field>
  </FormField>

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/news_items/news_items-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

News_itemsNew.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
  )
}

export default News_itemsNew
