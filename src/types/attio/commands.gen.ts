import { operation } from "../../commands/operation.ts";
import * as sdk from "./clients.ts";
export const groups = {
  objects: {
    description: "Objects are the core data models inside of Attio.",
    commands: {
      "list-objects": operation({
        call: sdk.getV2Objects,
        ...{ body: "none", description: "List objects", example: [], options: [] },
      }),
      "create-an-object": operation({
        call: sdk.postV2Objects,
        ...{
          body: "required",
          description: "Create an object",
          example: [
            "--body",
            '{"data":{"api_slug":"people","singular_noun":"Person","plural_noun":"People"}}',
          ],
          options: [],
        },
      }),
      "delete-an-object": operation({
        call: sdk.deleteV2ObjectsObject,
        ...{
          body: "none",
          description: "Delete an object",
          example: ["--object", "people"],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-an-object": operation({
        call: sdk.getV2ObjectsObject,
        ...{
          body: "none",
          description: "Get an object",
          example: ["--object", "people"],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-an-object": operation({
        call: sdk.patchV2ObjectsObject,
        ...{
          body: "required",
          description: "Update an object",
          example: [
            "--object",
            "people",
            "--body",
            '{"data":{"api_slug":"people","singular_noun":"Person","plural_noun":"People"}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  views: {
    description: "Views are saved table or board layouts for an object or a list.",
    commands: {
      "list-views-for-object": operation({
        call: sdk.getV2ObjectsObjectViews,
        ...{
          body: "none",
          description: "List views for object",
          example: ["--object", "people"],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description:
                "`true` to include archived views. See our [archiving guide](/docs/archiving-vs-deleting) for more information on archiving.",
              in: "query",
              name: "show_archived",
              required: false,
              type: "boolean",
            },
            {
              description:
                "The maximum number of views to return. Must be between 1 and 1000. Defaults to 500.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor from a previous response's `pagination.next_cursor`. Omit for the first page.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-an-object-view": operation({
        call: sdk.postV2ObjectsObjectViews,
        ...{
          body: "required",
          description: "Create an object view",
          example: [
            "--object",
            "people",
            "--body",
            '{"data":{"title":"Leads","type":"table","filter":{"and":[{"attribute":"name","op":"contains","value":"Ada"},{"or":[{"attribute":"stage","op":"eq","value":"Lead"},{"attribute":"stage","op":"empty"}]}]},"sorts":[{"attribute":"name","field":"last_name","direction":"asc"}],"attributes":[{"attribute":"name","field":"first_name"}],"kanban":{"status_attribute":["company",{"object":"companies","attribute":"name"}],"show_no_status_column":true,"attribute_label_display":"icon","aggregation":{"attribute":"deal_value","type":"sum"}}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "delete-an-object-view": operation({
        call: sdk.deleteV2ObjectsObjectViewsViewId,
        ...{
          body: "none",
          description: "Delete an object view",
          example: ["--object", "people", "--view-id", "cf7aaeb5-7507-4a84-9c26-9d36e34d7b70"],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the view.",
              in: "path",
              name: "view_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-an-object-view": operation({
        call: sdk.getV2ObjectsObjectViewsViewId,
        ...{
          body: "none",
          description: "Get an object view",
          example: ["--object", "people", "--view-id", "cf7aaeb5-7507-4a84-9c26-9d36e34d7b70"],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the view.",
              in: "path",
              name: "view_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-an-object-view": operation({
        call: sdk.patchV2ObjectsObjectViewsViewId,
        ...{
          body: "required",
          description: "Update an object view",
          example: [
            "--object",
            "people",
            "--view-id",
            "cf7aaeb5-7507-4a84-9c26-9d36e34d7b70",
            "--body",
            '{"data":{"title":"Leads","type":"kanban","filter":{"and":[{"attribute":"name","op":"contains","value":"Ada"},{"or":[{"attribute":"stage","op":"eq","value":"Lead"},{"attribute":"stage","op":"empty"}]}]},"sorts":[{"attribute":"name","field":"last_name","direction":"asc"}],"attributes":[{"attribute":"name","field":"first_name"}],"kanban":{"status_attribute":["company",{"object":"companies","attribute":"name"}],"show_no_status_column":true,"attribute_label_display":"icon","aggregation":{"attribute":"deal_value","type":"sum"}}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the object.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the view.",
              in: "path",
              name: "view_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "list-views-for-list": operation({
        call: sdk.getV2ListsListViews,
        ...{
          body: "none",
          description: "List views for list",
          example: ["--list", "33ebdbe9-e529-47c9-b894-0ba25e9c15c0"],
          options: [
            {
              description: "A UUID or slug to identify the list.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description:
                "`true` to include archived views. See our [archiving guide](/docs/archiving-vs-deleting) for more information on archiving.",
              in: "query",
              name: "show_archived",
              required: false,
              type: "boolean",
            },
            {
              description:
                "The maximum number of views to return. Must be between 1 and 1000. Defaults to 500.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor from a previous response's `pagination.next_cursor`. Omit for the first page.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-a-list-view": operation({
        call: sdk.postV2ListsListViews,
        ...{
          body: "required",
          description: "Create a list view",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--body",
            '{"data":{"title":"Leads","type":"table","filter":{"and":[{"attribute":"name","op":"contains","value":"Ada"},{"or":[{"attribute":"stage","op":"eq","value":"Lead"},{"attribute":"stage","op":"empty"}]}]},"sorts":[{"attribute":"name","field":"last_name","direction":"asc"}],"attributes":[{"attribute":"name","field":"first_name"}],"kanban":{"status_attribute":["company",{"object":"companies","attribute":"name"}],"show_no_status_column":true,"attribute_label_display":"icon","aggregation":{"attribute":"deal_value","type":"sum"}}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the list.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "delete-a-list-view": operation({
        call: sdk.deleteV2ListsListViewsViewId,
        ...{
          body: "none",
          description: "Delete a list view",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--view-id",
            "cf7aaeb5-7507-4a84-9c26-9d36e34d7b70",
          ],
          options: [
            {
              description: "A UUID or slug to identify the list.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the view.",
              in: "path",
              name: "view_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-list-view": operation({
        call: sdk.getV2ListsListViewsViewId,
        ...{
          body: "none",
          description: "Get a list view",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--view-id",
            "cf7aaeb5-7507-4a84-9c26-9d36e34d7b70",
          ],
          options: [
            {
              description: "A UUID or slug to identify the list.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the view.",
              in: "path",
              name: "view_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-list-view": operation({
        call: sdk.patchV2ListsListViewsViewId,
        ...{
          body: "required",
          description: "Update a list view",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--view-id",
            "cf7aaeb5-7507-4a84-9c26-9d36e34d7b70",
            "--body",
            '{"data":{"title":"Leads","type":"kanban","filter":{"and":[{"attribute":"name","op":"contains","value":"Ada"},{"or":[{"attribute":"stage","op":"eq","value":"Lead"},{"attribute":"stage","op":"empty"}]}]},"sorts":[{"attribute":"name","field":"last_name","direction":"asc"}],"attributes":[{"attribute":"name","field":"first_name"}],"kanban":{"status_attribute":["company",{"object":"companies","attribute":"name"}],"show_no_status_column":true,"attribute_label_display":"icon","aggregation":{"attribute":"deal_value","type":"sum"}}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the list.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the view.",
              in: "path",
              name: "view_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  activities: {
    description:
      "Activities model event-based data that can be logged against a record, for example a phone call.",
    commands: {
      "list-activities": operation({
        call: sdk.getV2Activities,
        ...{
          body: "none",
          description: "List activities",
          example: [],
          options: [
            {
              description:
                "The maximum number of activities to return. Must be between 1 and 1000. Defaults to 100.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor used to fetch the next page of activities. Responses with more activities will include a cursor for you to use here. If not provided, the first page will be returned.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-an-activity": operation({
        call: sdk.postV2Activities,
        ...{
          body: "required",
          description: "Create an activity",
          example: [
            "--body",
            '{"data":{"api_slug":"site_visits","singular_noun":"Site visit","plural_noun":"Site visits","extends":"interactions"}}',
          ],
          options: [],
        },
      }),
      "delete-an-activity": operation({
        call: sdk.deleteV2ActivitiesActivity,
        ...{
          body: "none",
          description: "Delete an activity",
          example: ["--activity", "phone_calls"],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-an-activity": operation({
        call: sdk.getV2ActivitiesActivity,
        ...{
          body: "none",
          description: "Get an activity",
          example: ["--activity", "phone_calls"],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-an-activity": operation({
        call: sdk.patchV2ActivitiesActivity,
        ...{
          body: "required",
          description: "Update an activity",
          example: [
            "--activity",
            "phone_calls",
            "--body",
            '{"data":{"api_slug":"site_visits","singular_noun":"Site visit","plural_noun":"Site visits"}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  attributes: {
    description: "Attributes model properties of objects, lists and activities.",
    commands: {
      "list-attributes": operation({
        call: sdk.getV2TargetIdentifierAttributes,
        ...{
          body: "none",
          description: "List attributes",
          example: ["--target", "lists", "--identifier", "33ebdbe9-e529-47c9-b894-0ba25e9c15c0"],
          options: [
            {
              description: "Whether the attributes are on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the attributes belong to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description:
                "The maximum number of results to return. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
            {
              description:
                "Whether archived attributes should be included in the results. See the [full guide to archiving here](/docs/archiving-vs-deleting).",
              in: "query",
              name: "show_archived",
              required: false,
              type: "boolean",
            },
          ],
        },
      }),
      "create-an-attribute": operation({
        call: sdk.postV2TargetIdentifierAttributes,
        ...{
          body: "required",
          description: "Create an attribute",
          example: [
            "--target",
            "lists",
            "--identifier",
            "97052eb9-e65e-443f-a297-f2d9a4a7f795",
            "--body",
            '{"data":{"title":"Your Attribute","description":"Lorem ipsum","api_slug":"my_attribute","type":"text","is_required":true,"is_unique":true,"is_multiselect":true,"default_value":{"type":"static","template":[{"value":5}]},"relationship":{"object":"companies","title":"Team members","api_slug":"team_members","is_multiselect":false},"config":{"currency":{"default_currency_code":"USD","display_type":"symbol"},"record_reference":{"allowed_objects":["people"]}}}}',
          ],
          options: [
            {
              description:
                "Whether the attribute is to be created on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-an-attribute": operation({
        call: sdk.getV2TargetIdentifierAttributesAttribute,
        ...{
          body: "none",
          description: "Get an attribute",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
          ],
          options: [
            {
              description: "Whether the attribute is on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-an-attribute": operation({
        call: sdk.patchV2TargetIdentifierAttributesAttribute,
        ...{
          body: "required",
          description: "Update an attribute",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"title":"Your Attribute","description":"Lorem ipsum","api_slug":"my_attribute","is_required":true,"is_unique":true,"default_value":{"type":"static","template":[{"value":5}]},"config":{"currency":{"default_currency_code":"USD","display_type":"symbol"},"record_reference":{"allowed_objects":["people"]}},"is_archived":false}}',
          ],
          options: [
            {
              description: "Whether the attribute is on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "list-select-options": operation({
        call: sdk.getV2TargetIdentifierAttributesAttributeOptions,
        ...{
          body: "none",
          description: "List select options",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
          ],
          options: [
            {
              description: "Whether the attribute is on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the select attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the attribute you want to list select options on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
            {
              description: "`true` if you want the results to include archived select options.",
              in: "query",
              name: "show_archived",
              required: false,
              type: "boolean",
            },
          ],
        },
      }),
      "create-a-select-option": operation({
        call: sdk.postV2TargetIdentifierAttributesAttributeOptions,
        ...{
          body: "required",
          description: "Create a select option",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"title":"Medium"}}',
          ],
          options: [
            {
              description: "Whether the attribute is on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the select attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute to create a select option on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-select-option": operation({
        call: sdk.patchV2TargetIdentifierAttributesAttributeOptionsOption,
        ...{
          body: "required",
          description: "Update a select option",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--option",
            "Medium",
            "--body",
            '{"data":{"title":"Medium","is_archived":false}}',
          ],
          options: [
            {
              description: "Whether the attribute is on an object, a list or an activity.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object, list or activity the select attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the select attribute.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or select option title to identify the select option you would like to update.",
              in: "path",
              name: "option",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "list-statuses": operation({
        call: sdk.getV2TargetIdentifierAttributesAttributeStatuses,
        ...{
          body: "none",
          description: "List statuses",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
          ],
          options: [
            {
              description: "Whether the attribute is on an object or a list.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object or list the status attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute you want to list statuses on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
            {
              description:
                "`true` if you want the results to include archived statuses. See our [archiving guide](/docs/archiving-vs-deleting) for more information on archiving.",
              in: "query",
              name: "show_archived",
              required: false,
              type: "boolean",
            },
          ],
        },
      }),
      "create-a-status": operation({
        call: sdk.postV2TargetIdentifierAttributesAttributeStatuses,
        ...{
          body: "required",
          description: "Create a status",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"title":"In Progress","celebration_enabled":true,"target_time_in_status":"P0Y0M1DT0H0M0S"}}',
          ],
          options: [
            {
              description: "Whether the attribute is on an object or a list.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object or list the status attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute the status will belong to.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-status": operation({
        call: sdk.patchV2TargetIdentifierAttributesAttributeStatusesStatus,
        ...{
          body: "required",
          description: "Update a status",
          example: [
            "--target",
            "lists",
            "--identifier",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--status",
            "In Progress",
            "--body",
            '{"data":{"title":"In Progress","celebration_enabled":true,"target_time_in_status":"P0Y0M1DT0H0M0S","is_archived":false}}',
          ],
          options: [
            {
              description: "Whether the attribute is on an object or a list.",
              in: "path",
              name: "target",
              required: true,
              type: "string",
            },
            {
              description:
                "A UUID or slug to identify the object or list the status attribute belongs to.",
              in: "path",
              name: "identifier",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute to update the status on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or status title to identify the status to update.",
              in: "path",
              name: "status",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  records: {
    description: "Records are individual instances of objects e.g. a specific person or company.",
    commands: {
      "list-records": operation({
        call: sdk.postV2ObjectsObjectRecordsQuery,
        ...{
          body: "required",
          description: "List records",
          example: [
            "--object",
            "people",
            "--body",
            '{"filter":{"name":"Ada Lovelace"},"sorts":[{"direction":"asc","attribute":"name","field":"last_name"}],"limit":500,"offset":0}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the object to list records for.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "create-a-record": operation({
        call: sdk.postV2ObjectsObjectRecords,
        ...{
          body: "required",
          description: "Create a record",
          example: [
            "--object",
            "people",
            "--body",
            '{"data":{"values":{"name":"Alice Adams","email_addresses":["alice@app.attio.com"]}}}',
          ],
          options: [
            {
              description:
                "The UUID or slug identifying the object the created record should belong to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "upsert-a-record": operation({
        call: sdk.putV2ObjectsObjectRecords,
        ...{
          body: "required",
          description: "Upsert a record",
          example: [
            "--object",
            "people",
            "--matching-attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"values":{"name":"Alice Adams","email_addresses":["alice@app.attio.com"]}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the object the record should belong to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description:
                "The ID or slug of the attribute to use to check if a record already exists. The attribute does not have to be unique, but a value that matches more than one record is rejected. We recommend a unique attribute, such as a domain, an email address or an ID from your own system.",
              in: "query",
              name: "matching_attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "delete-a-record": operation({
        call: sdk.deleteV2ObjectsObjectRecordsRecordId,
        ...{
          body: "none",
          description: "Delete a record",
          example: ["--object", "people", "--record-id", "891dcbfc-9141-415d-9b2a-2238a6cc012d"],
          options: [
            {
              description: "The UUID or slug of the object the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "The UUID of the record to delete.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-record": operation({
        call: sdk.getV2ObjectsObjectRecordsRecordId,
        ...{
          body: "none",
          description: "Get a record",
          example: ["--object", "people", "--record-id", "891dcbfc-9141-415d-9b2a-2238a6cc012d"],
          options: [
            {
              description: "A UUID or slug identifying the object that the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the record.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-record-append-multiselect-values": operation({
        call: sdk.patchV2ObjectsObjectRecordsRecordId,
        ...{
          body: "required",
          description: "Update a record (append multiselect values)",
          example: [
            "--object",
            "people",
            "--record-id",
            "891dcbfc-9141-415d-9b2a-2238a6cc012d",
            "--body",
            '{"data":{"values":{"name":"Alice Adams","email_addresses":["alice@app.attio.com"]}}}',
          ],
          options: [
            {
              description: "A UUID or slug of the object the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID of the record to update.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-record-overwrite-multiselect-values": operation({
        call: sdk.putV2ObjectsObjectRecordsRecordId,
        ...{
          body: "required",
          description: "Update a record (overwrite multiselect values)",
          example: [
            "--object",
            "people",
            "--record-id",
            "891dcbfc-9141-415d-9b2a-2238a6cc012d",
            "--body",
            '{"data":{"values":{"name":"Alice Adams","email_addresses":["alice@app.attio.com"]}}}',
          ],
          options: [
            {
              description: "A UUID or slug of the object the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID of the record to update.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "merge-two-records": operation({
        call: sdk.postV2ObjectsObjectRecordsMerge,
        ...{
          body: "required",
          description: "Merge two records",
          example: [
            "--object",
            "people",
            "--body",
            '{"data":{"primary_record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d","secondary_record_id":"bf071e1f-6035-429d-b874-d83ea64ea13b"}}',
          ],
          options: [
            {
              description: "A UUID or slug of the object both records belong to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "list-record-attribute-values": operation({
        call: sdk.getV2ObjectsObjectRecordsRecordIdAttributesAttributeValues,
        ...{
          body: "none",
          description: "List record attribute values",
          example: [
            "--object",
            "people",
            "--record-id",
            "891dcbfc-9141-415d-9b2a-2238a6cc012d",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
          ],
          options: [
            {
              description: "A UUID or slug to identify the object the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID to identify the record you want to query values on.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute you want to query values on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
            {
              description:
                "If `true`, the endpoint will return all historic values for the attribute. If `false`, the endpoint will only return the currently active value(s). Defaults to `false`. Cannot be set to `true` for COMINT attributes or enriched attributes on people/company objects.",
              in: "query",
              name: "show_historic",
              required: false,
              type: "boolean",
            },
            {
              description:
                "The maximum number of results to return. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
          ],
        },
      }),
      "write-record-attribute-values": operation({
        call: sdk.putV2ObjectsObjectRecordsRecordIdAttributesAttributeValues,
        ...{
          body: "required",
          description: "Write record attribute values",
          example: [
            "--object",
            "people",
            "--record-id",
            "891dcbfc-9141-415d-9b2a-2238a6cc012d",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"values":[{"value":"Acme (old name)","active_from":"2020-01-01T00:00:00Z","active_until":"2021-06-15T09:30:00Z"},{"value":"Acme Corporation","active_from":"2021-06-15T09:30:00Z","active_until":null}],"replace_history":true}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the object the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID to identify the record you want to query values on.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute you want to query values on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "list-record-entries": operation({
        call: sdk.getV2ObjectsObjectRecordsRecordIdEntries,
        ...{
          body: "none",
          description: "List record entries",
          example: ["--object", "people", "--record-id", "891dcbfc-9141-415d-9b2a-2238a6cc012d"],
          options: [
            {
              description: "A UUID or slug identifying the object that the record belongs to.",
              in: "path",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the record.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
            {
              description:
                "The maximum number of results to return. The default is `100` and the maximum is `1000`. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. The default is `0`. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
          ],
        },
      }),
      "search-records": operation({
        call: sdk.postV2ObjectsRecordsSearch,
        ...{
          body: "required",
          description: "Search records",
          example: [
            "--body",
            '{"query":"alan mathis","limit":25,"objects":["people","deals","1b31b79a-ddf9-4d57-a320-884061b2bcff"],"request_as":{"type":"workspace"}}',
          ],
          options: [],
        },
      }),
    },
  },
  "activity-records": {
    description:
      "Activity records are individual instances of activities, for example one specific phone call.",
    commands: {
      "list-activity-records": operation({
        call: sdk.postV2ActivitiesActivityRecordsQuery,
        ...{
          body: "required",
          description: "List activity records",
          example: [
            "--activity",
            "phone_calls",
            "--body",
            '{"filter":{"direction":"Outbound"},"sorts":[{"direction":"desc","attribute":"timestamp"}],"limit":500,"offset":0}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "create-an-activity-record": operation({
        call: sdk.postV2ActivitiesActivityRecords,
        ...{
          body: "required",
          description: "Create an activity record",
          example: [
            "--activity",
            "phone_calls",
            "--body",
            '{"data":{"values":{"direction":"Outbound"}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "upsert-an-activity-record": operation({
        call: sdk.putV2ActivitiesActivityRecords,
        ...{
          body: "required",
          description: "Upsert an activity record",
          example: [
            "--activity",
            "phone_calls",
            "--matching-attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"values":{"direction":"Outbound"}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
            {
              description:
                "The ID or slug of the attribute to use to check if an activity record already exists. The attribute does not have to be unique, but a value that matches more than one record is rejected. We recommend a unique attribute, such as a domain, an email address or an ID from your own system.",
              in: "query",
              name: "matching_attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "delete-an-activity-record": operation({
        call: sdk.deleteV2ActivitiesActivityRecordsRecordId,
        ...{
          body: "none",
          description: "Delete an activity record",
          example: [
            "--activity",
            "phone_calls",
            "--record-id",
            "5f4f2d9c-2b3e-4a83-9c76-1de3a3f14f26",
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the activity record to delete.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-an-activity-record": operation({
        call: sdk.getV2ActivitiesActivityRecordsRecordId,
        ...{
          body: "none",
          description: "Get an activity record",
          example: [
            "--activity",
            "phone_calls",
            "--record-id",
            "5f4f2d9c-2b3e-4a83-9c76-1de3a3f14f26",
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the activity record.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-an-activity-record-append-multiselect-values": operation({
        call: sdk.patchV2ActivitiesActivityRecordsRecordId,
        ...{
          body: "required",
          description: "Update an activity record (append multiselect values)",
          example: [
            "--activity",
            "phone_calls",
            "--record-id",
            "5f4f2d9c-2b3e-4a83-9c76-1de3a3f14f26",
            "--body",
            '{"data":{"values":{"direction":"Outbound"}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the activity record to update.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-an-activity-record-overwrite-multiselect-values": operation({
        call: sdk.putV2ActivitiesActivityRecordsRecordId,
        ...{
          body: "required",
          description: "Update an activity record (overwrite multiselect values)",
          example: [
            "--activity",
            "phone_calls",
            "--record-id",
            "5f4f2d9c-2b3e-4a83-9c76-1de3a3f14f26",
            "--body",
            '{"data":{"values":{"direction":"Outbound"}}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the activity.",
              in: "path",
              name: "activity",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the activity record to update.",
              in: "path",
              name: "record_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  sql: {
    description: "Query records and list entries across your workspace using SQL.",
    commands: {
      "query-sql": operation({
        call: sdk.postV2Sql,
        ...{
          body: "required",
          description: "Query SQL",
          example: [
            "--body",
            '{"sql":"SELECT * FROM companies WHERE (name = $name OR name = ANY($names)) AND created_at >= $since","parameters":{"name":{"type":"string","value":"Fundstack"},"since":{"type":"timestamp","value":"2023-01-01T15:00:00.000000000Z"},"names":{"type":"list","item_type":"string","value":["Fundstack","Acme"]}}}',
          ],
          options: [],
        },
      }),
    },
  },
  lists: {
    description: "Lists are used to model a particular process.",
    commands: {
      "list-all-lists": operation({
        call: sdk.getV2Lists,
        ...{ body: "none", description: "List all lists", example: [], options: [] },
      }),
      "create-a-list": operation({
        call: sdk.postV2Lists,
        ...{
          body: "required",
          description: "Create a list",
          example: [
            "--body",
            '{"data":{"name":"Enterprise Sales","api_slug":"enterprise_sales","parent_object":"people","workspace_access":"read-and-write","workspace_member_access":[{"workspace_member_id":"50cf242c-7fa3-4cad-87d0-75b1af71c57b","level":"read-and-write"}]}}',
          ],
          options: [],
        },
      }),
      "get-a-list": operation({
        call: sdk.getV2ListsList,
        ...{
          body: "none",
          description: "Get a list",
          example: ["--list", "33ebdbe9-e529-47c9-b894-0ba25e9c15c0"],
          options: [
            {
              description: "A UUID or slug to identify the list.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-list": operation({
        call: sdk.patchV2ListsList,
        ...{
          body: "required",
          description: "Update a list",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--body",
            '{"data":{"name":"Enterprise Sales","api_slug":"enterprise_sales","workspace_access":"read-and-write","workspace_member_access":[{"workspace_member_id":"50cf242c-7fa3-4cad-87d0-75b1af71c57b","level":"read-and-write"}]}}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the list to update.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  entries: {
    description: "Entries are elements in a list that reference a single parent record.",
    commands: {
      "list-entries": operation({
        call: sdk.postV2ListsListEntriesQuery,
        ...{
          body: "required",
          description: "List entries",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--body",
            '{"filter":{"name":"Ada Lovelace"},"sorts":[{"direction":"asc","attribute":"name","field":"last_name"}],"limit":500,"offset":0}',
          ],
          options: [
            {
              description: "A UUID or slug to identify the list to retrieve entries from.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "create-an-entry-add-record-to-list": operation({
        call: sdk.postV2ListsListEntries,
        ...{
          body: "required",
          description: "Create an entry (add record to list)",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--body",
            '{"data":{"parent_record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d","parent_object":"people","entry_values":{"41252299-f8c7-4b5e-99c9-4ff8321d2f96":"Text value","multiselect_attribute":["Select option 1","Select option 2"]}}}',
          ],
          options: [
            {
              description:
                "The UUID or slug identifying the list that the created list entry should belong to.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "upsert-a-list-entry-by-parent": operation({
        call: sdk.putV2ListsListEntries,
        ...{
          body: "required",
          description: "Upsert a list entry by parent",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--body",
            '{"data":{"parent_record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d","parent_object":"people","entry_values":{"41252299-f8c7-4b5e-99c9-4ff8321d2f96":"Text value","multiselect_attribute":["Select option 1","Select option 2"]}}}',
          ],
          options: [
            {
              description: "A UUID or slug of the list the list entry belongs to.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "delete-a-list-entry": operation({
        call: sdk.deleteV2ListsListEntriesEntryId,
        ...{
          body: "none",
          description: "Delete a list entry",
          example: [
            "--list",
            "enterprise_sales",
            "--entry-id",
            "2e6e29ea-c4e0-4f44-842d-78a891f8c156",
          ],
          options: [
            {
              description: "A UUID or slug identifying the list the entry is in.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the entry to delete.",
              in: "path",
              name: "entry_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-list-entry": operation({
        call: sdk.getV2ListsListEntriesEntryId,
        ...{
          body: "none",
          description: "Get a list entry",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--entry-id",
            "2e6e29ea-c4e0-4f44-842d-78a891f8c156",
          ],
          options: [
            {
              description: "A UUID or slug identifying the list the entry is in.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the entry.",
              in: "path",
              name: "entry_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-list-entry-append-multiselect-values": operation({
        call: sdk.patchV2ListsListEntriesEntryId,
        ...{
          body: "required",
          description: "Update a list entry (append multiselect values)",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--entry-id",
            "2e6e29ea-c4e0-4f44-842d-78a891f8c156",
            "--body",
            '{"data":{"entry_values":{"41252299-f8c7-4b5e-99c9-4ff8321d2f96":"Text value","multiselect_attribute":["Select option 1","Select option 2"]}}}',
          ],
          options: [
            {
              description: "A UUID or slug of the list the list entry belongs to.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID of the list entry to update.",
              in: "path",
              name: "entry_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-list-entry-overwrite-multiselect-values": operation({
        call: sdk.putV2ListsListEntriesEntryId,
        ...{
          body: "required",
          description: "Update a list entry (overwrite multiselect values)",
          example: [
            "--list",
            "33ebdbe9-e529-47c9-b894-0ba25e9c15c0",
            "--entry-id",
            "2e6e29ea-c4e0-4f44-842d-78a891f8c156",
            "--body",
            '{"data":{"entry_values":{"41252299-f8c7-4b5e-99c9-4ff8321d2f96":"Text value","multiselect_attribute":["Select option 1","Select option 2"]}}}',
          ],
          options: [
            {
              description: "A UUID or slug of the list the list entry belongs to.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID of the list entry to update.",
              in: "path",
              name: "entry_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "list-attribute-values-for-a-list-entry": operation({
        call: sdk.getV2ListsListEntriesEntryIdAttributesAttributeValues,
        ...{
          body: "none",
          description: "List attribute values for a list entry",
          example: [
            "--list",
            "enterprise_sales",
            "--entry-id",
            "2e6e29ea-c4e0-4f44-842d-78a891f8c156",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
          ],
          options: [
            {
              description: "A UUID or slug identifying the list the entry is in.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the entry.",
              in: "path",
              name: "entry_id",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute you want to query values on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
            {
              description:
                "If `true`, the endpoint will return all historic values for the attribute. If `false`, the endpoint will only return the currently active value(s). Defaults to `false`. Can only be set to `true` for attributes which support historic data; the endpoint will throw if set to `true` for non-historic attributes.",
              in: "query",
              name: "show_historic",
              required: false,
              type: "boolean",
            },
            {
              description:
                "The maximum number of results to return. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
          ],
        },
      }),
      "write-list-entry-attribute-values": operation({
        call: sdk.putV2ListsListEntriesEntryIdAttributesAttributeValues,
        ...{
          body: "required",
          description: "Write list entry attribute values",
          example: [
            "--list",
            "enterprise_sales",
            "--entry-id",
            "2e6e29ea-c4e0-4f44-842d-78a891f8c156",
            "--attribute",
            "41252299-f8c7-4b5e-99c9-4ff8321d2f96",
            "--body",
            '{"data":{"values":[{"value":"Acme (old name)","active_from":"2020-01-01T00:00:00Z","active_until":"2021-06-15T09:30:00Z"},{"value":"Acme Corporation","active_from":"2021-06-15T09:30:00Z","active_until":null}],"replace_history":true}}',
          ],
          options: [
            {
              description: "A UUID or slug identifying the list the entry is in.",
              in: "path",
              name: "list",
              required: true,
              type: "string",
            },
            {
              description: "A UUID identifying the entry.",
              in: "path",
              name: "entry_id",
              required: true,
              type: "string",
            },
            {
              description: "A UUID or slug to identify the attribute you want to query values on.",
              in: "path",
              name: "attribute",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  "workspace-members": {
    description: "Workspace members represent a user with access to a workspace.",
    commands: {
      "list-workspace-members": operation({
        call: sdk.getV2WorkspaceMembers,
        ...{ body: "none", description: "List workspace members", example: [], options: [] },
      }),
      "get-a-workspace-member": operation({
        call: sdk.getV2WorkspaceMembersWorkspaceMemberId,
        ...{
          body: "none",
          description: "Get a workspace member",
          example: ["--workspace-member-id", "50cf242c-7fa3-4cad-87d0-75b1af71c57b"],
          options: [
            {
              description: "A UUID to identify the workspace member.",
              in: "path",
              name: "workspace_member_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  notes: {
    description: "Notes are rich text documents that reference a single parent record.",
    commands: {
      "list-notes": operation({
        call: sdk.getV2Notes,
        ...{
          body: "none",
          description: "List notes",
          example: [],
          options: [
            {
              description:
                "The maximum number of results to return. The default is `10` and the maximum is `50`. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. The default is `0`. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
            {
              description: "The slug or ID of the parent object the notes belong to.",
              in: "query",
              name: "parent_object",
              required: false,
              type: "string",
            },
            {
              description: "The ID of the parent record the notes belong to.",
              in: "query",
              name: "parent_record_id",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-a-note": operation({
        call: sdk.postV2Notes,
        ...{
          body: "required",
          description: "Create a note",
          example: [
            "--body",
            '{"data":{"parent_object":"people","parent_record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d","title":"Initial Prospecting Call Summary","format":"markdown","content":"# Meeting Recap: Q4 Planning\\n\\n**Date:** 2023-10-26\\n**Attendees:** Alex, Jamie, Casey\\n\\n## Key Discussion Points\\n\\n- Reviewed Q3 performance metrics.\\n- Brainstormed key initiatives for Q4.\\n- Discussed budget allocation for ==Project Phoenix==.\\n\\n## Action Items\\n\\n1. Alex to finalize Q4 roadmap by EOD Friday.\\n2. Jamie to schedule follow-up with [Marketing Team](https://app.attio.com/teams/marketing).\\n3. Casey to draft initial budget for ~~Project Chimera~~ (now deferred).\\n\\n*Next steps: Review draft roadmap next week.*","created_at":"2023-01-01T15:00:00.000000000Z","meeting_id":"14beef7a-99f7-4534-a87e-70b564330a4c"}}',
          ],
          options: [],
        },
      }),
      "delete-a-note": operation({
        call: sdk.deleteV2NotesNoteId,
        ...{
          body: "none",
          description: "Delete a note",
          example: ["--note-id", "ff3f3bd4-40f4-4f80-8187-cd02385af424"],
          options: [
            {
              description: "A UUID which identifies the note to delete.",
              in: "path",
              name: "note_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-note": operation({
        call: sdk.getV2NotesNoteId,
        ...{
          body: "none",
          description: "Get a note",
          example: ["--note-id", "ff3f3bd4-40f4-4f80-8187-cd02385af424"],
          options: [
            {
              description: "A UUID which identifies the note.",
              in: "path",
              name: "note_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-note": operation({
        call: sdk.patchV2NotesNoteId,
        ...{
          body: "required",
          description: "Update a note",
          example: [
            "--note-id",
            "ff3f3bd4-40f4-4f80-8187-cd02385af424",
            "--body",
            '{"data":{"title":"Initial Prospecting Call Summary","format":"markdown","content":"# Meeting Recap: Q4 Planning\\n\\n**Date:** 2023-10-26\\n**Attendees:** Alex, Jamie, Casey\\n\\n## Key Discussion Points\\n\\n- Reviewed Q3 performance metrics.\\n- Brainstormed key initiatives for Q4.\\n- Discussed budget allocation for ==Project Phoenix==.\\n\\n## Action Items\\n\\n1. Alex to finalize Q4 roadmap by EOD Friday.\\n2. Jamie to schedule follow-up with [Marketing Team](https://app.attio.com/teams/marketing).\\n3. Casey to draft initial budget for ~~Project Chimera~~ (now deferred).\\n\\n*Next steps: Review draft roadmap next week.*"}}',
          ],
          options: [
            {
              description: "A UUID which identifies the note to update.",
              in: "path",
              name: "note_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  tasks: {
    description:
      "A task is a defined, actionable item with references to linked records and assigned workspace members.",
    commands: {
      "list-tasks": operation({
        call: sdk.getV2Tasks,
        ...{
          body: "none",
          description: "List tasks",
          example: [],
          options: [
            {
              description:
                "The maximum number of results to return. Defaults to 500. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. Defaults to 0. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
            {
              description:
                'Optionally sort the results. "created_at:asc" returns oldest results first, "created_at:desc" returns the newest results first. "completed_at:asc" and "completed_at:desc" sort by completion time. With "completed_at:asc", incomplete tasks (no completion date) appear first, followed by completed tasks oldest-first. With "completed_at:desc", completed tasks appear first (newest-first), followed by incomplete tasks. To exclude incomplete tasks, filter by is_completed. If unspecified, defaults to "created_at:asc" (oldest results first).',
              in: "query",
              name: "sort",
              required: false,
              type: "string",
            },
            {
              description:
                "Pass a value to this parameter to filter results to only those tasks that contain the specified record in the `linked_records` property of the task. This parameter should identify the object that the linked record belongs to. For example, if filtering to tasks that link to a specific person record, this parameter should be `people`. If provided, `linked_record_id` must also be provided.",
              in: "query",
              name: "linked_object",
              required: false,
              type: "string",
            },
            {
              description:
                "Pass a value to this parameter to filter results to only those tasks that contain the specified record in the `linked_records` property of the task. This parameter should contain the record ID of the linked record. If provided, `linked_object` must also be provided.",
              in: "query",
              name: "linked_record_id",
              required: false,
              type: "string",
            },
            {
              description:
                "Filter tasks by workspace member assignees. Workspace members can be referenced by either their email address or ID. Pass an empty value or the string `null` to find tasks with no assignee.",
              in: "query",
              name: "assignee",
              required: false,
              type: "string",
            },
            {
              description:
                "Filter tasks by whether they have been completed. By default, both completed and non-completed tasks are returned. Specify `true` to only return completed tasks, or `false` to only return non-completed tasks.",
              in: "query",
              name: "is_completed",
              required: false,
              type: "boolean",
            },
          ],
        },
      }),
      "create-a-task": operation({
        call: sdk.postV2Tasks,
        ...{
          body: "required",
          description: "Create a task",
          example: [
            "--body",
            '{"data":{"content":"Follow up on current software solutions","format":"plaintext","deadline_at":"2023-01-01T15:00:00.000000000Z","is_completed":false,"linked_records":["person@company.com","fundstack.com"],"assignees":[{"referenced_actor_type":"workspace-member","referenced_actor_id":"50cf242c-7fa3-4cad-87d0-75b1af71c57b"}]}}',
          ],
          options: [],
        },
      }),
      "delete-a-task": operation({
        call: sdk.deleteV2TasksTaskId,
        ...{
          body: "none",
          description: "Delete a task",
          example: ["--task-id", "649e34f4-c39a-4f4d-99ef-48a36bef8f04"],
          options: [
            {
              description: "The ID of the task to delete.",
              in: "path",
              name: "task_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-task": operation({
        call: sdk.getV2TasksTaskId,
        ...{
          body: "none",
          description: "Get a task",
          example: ["--task-id", "649e34f4-c39a-4f4d-99ef-48a36bef8f04"],
          options: [
            {
              description: "The ID of the task.",
              in: "path",
              name: "task_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-task": operation({
        call: sdk.patchV2TasksTaskId,
        ...{
          body: "required",
          description: "Update a task",
          example: [
            "--task-id",
            "649e34f4-c39a-4f4d-99ef-48a36bef8f04",
            "--body",
            '{"data":{"deadline_at":"2023-01-01T15:00:00.000000000Z","is_completed":false,"linked_records":["person@company.com","fundstack.com"],"assignees":[{"referenced_actor_type":"workspace-member","referenced_actor_id":"50cf242c-7fa3-4cad-87d0-75b1af71c57b"}]}}',
          ],
          options: [
            {
              description: "The ID of the task to update.",
              in: "path",
              name: "task_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  threads: {
    description: "Threads are groups of comments on either a record or entry.",
    commands: {
      "list-threads": operation({
        call: sdk.getV2Threads,
        ...{
          body: "none",
          description: "List threads",
          example: [],
          options: [
            {
              description:
                "Use this parameter to filter to threads on a specific record. Must be passed with `object`.",
              in: "query",
              name: "record_id",
              required: false,
              type: "string",
            },
            {
              description:
                "Use this parameter to filter to threads on a specific record. Must be passed with `record_id`. Accepts either a slug or an ID.",
              in: "query",
              name: "object",
              required: false,
              type: "string",
            },
            {
              description:
                "Use this parameter to filter to threads on a specific entry. Must be passed with `list`.",
              in: "query",
              name: "entry_id",
              required: false,
              type: "string",
            },
            {
              description:
                "Use this parameter to filter to threads on a specific entry. Must be passed with `entry_id`. Accepts either a slug or an ID.",
              in: "query",
              name: "list",
              required: false,
              type: "string",
            },
            {
              description:
                "The maximum number of results to return. The default is `10` and the maximum is `50`. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning. The default is `0`. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
          ],
        },
      }),
      "get-a-thread-and-its-comments": operation({
        call: sdk.getV2ThreadsThreadId,
        ...{
          body: "none",
          description: "Get a thread and its comments",
          example: ["--thread-id", "a649e4d9-435c-43fb-83ba-847b4876f27a"],
          options: [
            {
              description: "A UUID which identifies the thread.",
              in: "path",
              name: "thread_id",
              required: true,
              type: "string",
            },
            {
              description:
                "The maximum number of comments to return. Defaults to `250`, which is also the maximum.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A cursor for pagination. Use the `next_cursor` from the previous response to get the next page of comments.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
            {
              description: "Only return comments created after this timestamp.",
              in: "query",
              name: "created_after",
              required: false,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  comments: {
    description: "Comments are messages on a thread.",
    commands: {
      "create-a-comment": operation({
        call: sdk.postV2Comments,
        ...{
          body: "required",
          description: "Create a comment",
          example: [
            "--body",
            '{"data":{"format":"plaintext","content":"If I put the email address of my colleague on Attio in here, e.g. alice@attio.com, they will be notified. Other emails (e.g. person@example.com) will be turned into clickable links.","author":{"type":"workspace-member","id":"50cf242c-7fa3-4cad-87d0-75b1af71c57b"},"created_at":"2023-01-01T15:00:00.000000000Z","thread_id":"aa1dc1d9-93ac-4c6c-987e-16b6eea9aab2"}}',
          ],
          options: [],
        },
      }),
      "delete-a-comment": operation({
        call: sdk.deleteV2CommentsCommentId,
        ...{
          body: "none",
          description: "Delete a comment",
          example: ["--comment-id", "aa1dc1d9-93ac-4c6c-987e-16b6eea9aab2"],
          options: [
            {
              description: "The ID of the comment to delete.",
              in: "path",
              name: "comment_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-comment": operation({
        call: sdk.getV2CommentsCommentId,
        ...{
          body: "none",
          description: "Get a comment",
          example: ["--comment-id", "aa1dc1d9-93ac-4c6c-987e-16b6eea9aab2"],
          options: [
            {
              description: "A UUID which identifies the comment.",
              in: "path",
              name: "comment_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  emails: {
    description: "Emails are messages synced from connected mailboxes.",
    commands: {
      "list-emails": operation({
        call: sdk.getV2Emails,
        ...{
          body: "none",
          description: "List emails",
          example: [],
          options: [
            {
              description:
                "The maximum number of emails to return. Must be between 1 and 50. Defaults to 25.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor used to fetch the next page of emails. Responses with more emails will include a cursor for you to use here. If not provided, the first page will be returned.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
            {
              description:
                "The object to filter emails by. Must be the slug or ID of either the people or companies object. If provided, linked_record_ids must also be provided.",
              in: "query",
              name: "linked_object",
              required: false,
              type: "string",
            },
            {
              description:
                "A comma-separated list of up to 10 record IDs to filter emails by. All IDs must belong to the object given in `linked_object`, so filtering by both people and companies requires two requests. If provided, linked_object must also be provided.",
              in: "query",
              name: "linked_record_ids",
              required: false,
              type: "string",
            },
            {
              description:
                "A comma-separated list of up to 10 email addresses. Emails that include at least one of them as a participant are returned.",
              in: "query",
              name: "participants",
              required: false,
              type: "string",
            },
            {
              description:
                "A domain to filter emails by. Emails with at least one participant at this domain are returned.",
              in: "query",
              name: "domain",
              required: false,
              type: "string",
            },
            {
              description:
                "Only return emails sent after this timestamp. `sent_after` is exclusive, so an email sent at exactly this timestamp is not returned.",
              in: "query",
              name: "sent_after",
              required: false,
              type: "string",
            },
            {
              description:
                "Only return emails sent before this timestamp. `sent_before` is exclusive, so an email sent at exactly this timestamp is not returned.",
              in: "query",
              name: "sent_before",
              required: false,
              type: "string",
            },
            {
              description:
                "If `true`, an email is only returned when at least one participant outside your workspace looks like a person rather than an automated sender (`notifications@`, `no-reply@`, meeting notetakers, …). Defaults to `false`, which returns every email regardless of who sent it.",
              in: "query",
              name: "exclude_automated_participants",
              required: false,
              type: "boolean",
            },
          ],
        },
      }),
    },
  },
  sequences: {
    description: "Sequences are automated email campaigns sent from Attio.",
    commands: {
      "add-emails-to-the-unsubscribe-list": operation({
        call: sdk.postV2SequencesUnsubscribedEmails,
        ...{
          body: "required",
          description: "Add emails to the unsubscribe list",
          example: ["--body", '{"data":{"email_addresses":["person@example.com"]}}'],
          options: [],
        },
      }),
    },
  },
  "workspace-blocklist": {
    description: "An address is an email address (jane@acme.com) or a domain (acme.com).",
    commands: {
      "list-workspace-blocklist-addresses": operation({
        call: sdk.getV2WorkspaceBlocklistAddresses,
        ...{
          body: "none",
          description: "List workspace blocklist addresses",
          example: [],
          options: [
            {
              description:
                "The maximum number of addresses to return. Must be between 1 and 500. Defaults to 500.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor used to fetch the next page of addresses. Responses with more addresses will include a cursor for you to use here. If not provided, the first page will be returned.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "add-or-update-workspace-blocklist-addresses": operation({
        call: sdk.putV2WorkspaceBlocklistAddresses,
        ...{
          body: "required",
          description: "Add or update workspace blocklist addresses",
          example: [
            "--body",
            '{"data":{"addresses":[{"address":"lists@acme.com","enforcement_level":"blocked"},{"address":"https://www.newsletter.example.com","enforcement_level":"blocked"},{"address":"jane@acme.com","enforcement_level":"protected"}]}}',
          ],
          options: [],
        },
      }),
      "delete-a-workspace-blocklist-address": operation({
        call: sdk.deleteV2WorkspaceBlocklistAddressesAddress,
        ...{
          body: "none",
          description: "Delete a workspace blocklist address",
          example: ["--address", "jane@acme.com"],
          options: [
            {
              description:
                "An email address or a domain. Attio works out which one it is. Email addresses are trimmed and lowercased, and their host must be a valid domain. Domains are trimmed and lowercased, a URL is reduced to its hostname, and a leading `www.` is removed; subdomains are kept. Single labels (`acme`), bare public suffixes (`com`), unknown suffixes, IP addresses, wildcards and values over 253 characters are rejected.",
              in: "path",
              name: "address",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  meetings: {
    description:
      "Meetings are events synced from your calendar, added manually or added from third-party integrations.",
    commands: {
      "list-meetings": operation({
        call: sdk.getV2Meetings,
        ...{
          body: "none",
          description: "List meetings",
          example: [],
          options: [
            {
              description:
                "The maximum number of meetings to return. Must be between 1 and 200. Defaults to 50.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor used to fetch the next page of meetings. Responses with more meetings will include a cursor for you to use here. If not provided, the first page will be returned.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
            {
              description:
                "The object to filter meetings by. Must be a valid object slug or ID. If provided, linked_record_id must also be provided.",
              in: "query",
              name: "linked_object",
              required: false,
              type: "string",
            },
            {
              description:
                "Used to filter meetings to only those values that include a specific linked record. Must be a valid record ID. If provided, linked_object must also be provided. When combined with `participants`, the filters are combined with OR: meetings matching either filter are returned.",
              in: "query",
              name: "linked_record_id",
              required: false,
              type: "string",
            },
            {
              description:
                "A comma-separated list of emails to filter meetings by. If provided, meetings will be filtered to only include meetings that include at least one of the provided emails as participants. When combined with `linked_record_id`, the filters are combined with OR: meetings matching either filter are returned.",
              in: "query",
              name: "participants",
              required: false,
              type: "string",
            },
            {
              description: "The order in which to sort the meetings. Defaults to start_asc.",
              in: "query",
              name: "sort",
              required: false,
              type: "string",
            },
            {
              description:
                "Use `ends_from` to filter meetings to only those that end after the specified timestamp. `ends_from` is inclusive, meaning that meetings that end at the exact timestamp will be included in results. When evaluating all-day meetings, we filter results from the perspective of a specific timezone (see `timezone` for more information).",
              in: "query",
              name: "ends_from",
              required: false,
              type: "string",
            },
            {
              description:
                "Use `starts_before` to filter meetings to only those that start before the specified timestamp. `starts_before` is exclusive, meaning that meetings that start at the exact timestamp will not be included in results. When evaluating all-day meetings, we filter results from the perspective of a specific timezone (see `timezone` for more information).",
              in: "query",
              name: "starts_before",
              required: false,
              type: "string",
            },
            {
              description:
                "The timezone to use when filtering meetings using `ends_from` and `starts_before`. Defaults to UTC. This property has no effect for non-all-day meetings.",
              in: "query",
              name: "timezone",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-a-meeting": operation({
        call: sdk.postV2Meetings,
        ...{
          body: "required",
          description: "Create a meeting",
          example: [
            "--body",
            '{"data":{"title":"Onboarding Session","description":"Getting you up to speed with the platform and answering any questions you have.","start":{"datetime":"2027-11-27T14:00:00Z","timezone":"America/New_York"},"end":{"datetime":"2027-11-27T15:00:00Z","timezone":"America/New_York"},"is_all_day":false,"participants":[{"email_address":"person@company.com","is_organizer":true,"status":"accepted","name":"Simon Mitchell"}],"linked_records":[{"object":"people","record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d"}]}}',
          ],
          options: [],
        },
      }),
      "delete-a-meeting": operation({
        call: sdk.deleteV2MeetingsMeetingId,
        ...{
          body: "none",
          description: "Delete a meeting",
          example: ["--meeting-id", "cb59ab17-ad15-460c-a126-0715617c0853"],
          options: [
            {
              description: "A UUID which identifies the meeting to delete.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-meeting": operation({
        call: sdk.getV2MeetingsMeetingId,
        ...{
          body: "none",
          description: "Get a meeting",
          example: ["--meeting-id", "cb59ab17-ad15-460c-a126-0715617c0853"],
          options: [
            {
              description: "A UUID which identifies the meeting.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-meeting-append-linked-records": operation({
        call: sdk.patchV2MeetingsMeetingId,
        ...{
          body: "required",
          description: "Update a meeting (append linked records)",
          example: [
            "--meeting-id",
            "cb59ab17-ad15-460c-a126-0715617c0853",
            "--body",
            '{"data":{"linked_records":[{"object":"people","record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d"}]}}',
          ],
          options: [
            {
              description: "A UUID which identifies the meeting to update.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-meeting-overwrite-linked-records": operation({
        call: sdk.putV2MeetingsMeetingId,
        ...{
          body: "required",
          description: "Update a meeting (overwrite linked records)",
          example: [
            "--meeting-id",
            "cb59ab17-ad15-460c-a126-0715617c0853",
            "--body",
            '{"data":{"linked_records":[{"object":"people","record_id":"891dcbfc-9141-415d-9b2a-2238a6cc012d"}]}}',
          ],
          options: [
            {
              description: "A UUID which identifies the meeting to update.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  "call-recordings": {
    description:
      "Call recordings store video, audio, transcript and speaker information for calls.",
    commands: {
      "list-call-recordings": operation({
        call: sdk.getV2MeetingsMeetingIdCallRecordings,
        ...{
          body: "none",
          description: "List call recordings",
          example: ["--meeting-id", "cb59ab17-ad15-460c-a126-0715617c0853"],
          options: [
            {
              description: "The ID of the meeting to list call recordings for.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
            {
              description:
                "The maximum number of results to return. Defaults to 50 with a maximum of 200.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A cursor for pagination. Use the `next_cursor` from the previous response to get the next page of results.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-call-recording": operation({
        call: sdk.postV2MeetingsMeetingIdCallRecordings,
        ...{
          body: "required",
          description: "Create call recording",
          example: [
            "--meeting-id",
            "cb59ab17-ad15-460c-a126-0715617c0853",
            "--body",
            '{"data":{"video_url":"https://example.com/recording.mp4","transcript":[{"speech":"Hello everyone, welcome to the meeting.","start_time":0.5123,"end_time":3.2123,"speaker":{"name":"Simon Mitchell","email_address":"person@company.com"}}]}}',
          ],
          options: [
            {
              description: "The ID of the meeting this recording belongs to.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "delete-call-recording": operation({
        call: sdk.deleteV2MeetingsMeetingIdCallRecordingsCallRecordingId,
        ...{
          body: "none",
          description: "Delete call recording",
          example: [
            "--meeting-id",
            "cb59ab17-ad15-460c-a126-0715617c0853",
            "--call-recording-id",
            "e8f2a3b7-9b4d-4c5e-8a1f-3d7b2c5e8f9a",
          ],
          options: [
            {
              description: "The ID of the meeting this call recording belongs to.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
            {
              description: "The ID of the call recording to delete.",
              in: "path",
              name: "call_recording_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-call-recording": operation({
        call: sdk.getV2MeetingsMeetingIdCallRecordingsCallRecordingId,
        ...{
          body: "none",
          description: "Get call recording",
          example: [
            "--meeting-id",
            "cb59ab17-ad15-460c-a126-0715617c0853",
            "--call-recording-id",
            "e8f2a3b7-9b4d-4c5e-8a1f-3d7b2c5e8f9a",
          ],
          options: [
            {
              description: "The ID of the meeting this recording belongs to.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
            {
              description: "The ID of the call recording to retrieve.",
              in: "path",
              name: "call_recording_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  transcripts: {
    description:
      "Transcripts contain the speech segments and speaker information for a call recording.",
    commands: {
      "deprecated-get-call-transcript": operation({
        call: sdk.getV2MeetingsMeetingIdCallRecordingsCallRecordingIdTranscript,
        ...{
          body: "none",
          description: "Deprecated: Get call transcript",
          example: [
            "--meeting-id",
            "cb59ab17-ad15-460c-a126-0715617c0853",
            "--call-recording-id",
            "e8f2a3b7-9b4d-4c5e-8a1f-3d7b2c5e8f9a",
          ],
          options: [
            {
              description: "The ID of the meeting.",
              in: "path",
              name: "meeting_id",
              required: true,
              type: "string",
            },
            {
              description: "The ID of the call recording to get the transcript for.",
              in: "path",
              name: "call_recording_id",
              required: true,
              type: "string",
            },
            {
              description:
                "A cursor for pagination through transcript segments. Use the `next_cursor` from the previous response to get the next page of speech segments within this transcript.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  files: {
    description:
      "Files are documents and folders linked to records, stored either in Attio or connected via external storage providers.",
    commands: {
      "list-files": operation({
        call: sdk.getV2Files,
        ...{
          body: "none",
          description: "List files",
          example: ["--object", "<object>", "--record-id", "<record_id>"],
          options: [
            {
              description: "The object slug or ID.",
              in: "query",
              name: "object",
              required: true,
              type: "string",
            },
            {
              description: "The record ID for the specific record whose files you want to list.",
              in: "query",
              name: "record_id",
              required: true,
              type: "string",
            },
            {
              description: "Filter results by storage provider.",
              in: "query",
              name: "storage_provider",
              required: false,
              type: "string",
            },
            {
              description:
                "Filter by parent folder ID. Each file entry has provided optioanl parent_folder_id that can be used to filter results by folder. When omitted, entries at all nesting levels are returned.",
              in: "query",
              name: "parent_folder_id",
              required: false,
              type: "string",
            },
            {
              description:
                "The maximum number of files to return. Must be between 1 and 200. Defaults to 50.",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "A pagination cursor used to fetch the next page of files. Responses with more files will include a cursor for you to use here. If not provided, the first page will be returned.",
              in: "query",
              name: "cursor",
              required: false,
              type: "string",
            },
          ],
        },
      }),
      "create-a-folder": operation({
        call: sdk.postV2Files,
        ...{
          body: "required",
          description: "Create a folder",
          example: [
            "--body",
            '{"object":"people","record_id":"bf071e1f-6035-429d-b874-d83ea64ea13b","file_type":"folder","name":"Documents","parent_folder_id":"a1b2c3d4-e5f6-7890-abcd-ef1234567890"}',
          ],
          options: [],
        },
      }),
      "delete-a-file": operation({
        call: sdk.deleteV2FilesFileId,
        ...{
          body: "none",
          description: "Delete a file",
          example: ["--file-id", "a1b2c3d4-e5f6-7890-abcd-ef1234567890"],
          options: [
            {
              description: "A UUID which identifies the file to delete.",
              in: "path",
              name: "file_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-file": operation({
        call: sdk.getV2FilesFileId,
        ...{
          body: "none",
          description: "Get a file",
          example: ["--file-id", "a1b2c3d4-e5f6-7890-abcd-ef1234567890"],
          options: [
            {
              description: "A UUID which identifies the file entry.",
              in: "path",
              name: "file_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  webhooks: {
    description:
      "Webhooks allow you to listen for changes to data in Attio, for example when a record is updated.",
    commands: {
      "list-webhooks": operation({
        call: sdk.getV2Webhooks,
        ...{
          body: "none",
          description: "List webhooks",
          example: [],
          options: [
            {
              description:
                "The maximum number of results to return, between 10 and 100, defaults to 10. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "limit",
              required: false,
              type: "integer",
            },
            {
              description:
                "The number of results to skip over before returning, defaults to 0. See the [full guide to pagination here](/rest-api/guides/pagination).",
              in: "query",
              name: "offset",
              required: false,
              type: "integer",
            },
          ],
        },
      }),
      "create-a-webhook": operation({
        call: sdk.postV2Webhooks,
        ...{
          body: "required",
          description: "Create a webhook",
          example: [
            "--body",
            '{"data":{"target_url":"https://example.com/webhook","subscriptions":[{"event_type":"note.created","filter":{"$and":[{"field":"parent_object_id","operator":"equals","value":"97052eb9-e65e-443f-a297-f2d9a4a7f795"}]}}]}}',
          ],
          options: [],
        },
      }),
      "delete-a-webhook": operation({
        call: sdk.deleteV2WebhooksWebhookId,
        ...{
          body: "none",
          description: "Delete a webhook",
          example: ["--webhook-id", "23e42eaf-323a-41da-b5bb-fd67eebda553"],
          options: [
            {
              description: "A UUID identifying the webhook to delete.",
              in: "path",
              name: "webhook_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "get-a-webhook": operation({
        call: sdk.getV2WebhooksWebhookId,
        ...{
          body: "none",
          description: "Get a webhook",
          example: ["--webhook-id", "23e42eaf-323a-41da-b5bb-fd67eebda553"],
          options: [
            {
              description: "A UUID which identifies the webhook.",
              in: "path",
              name: "webhook_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
      "update-a-webhook": operation({
        call: sdk.patchV2WebhooksWebhookId,
        ...{
          body: "required",
          description: "Update a webhook",
          example: [
            "--webhook-id",
            "23e42eaf-323a-41da-b5bb-fd67eebda553",
            "--body",
            '{"data":{"target_url":"https://example.com/webhook","subscriptions":[{"event_type":"note.created","filter":{"$and":[{"field":"parent_object_id","operator":"equals","value":"97052eb9-e65e-443f-a297-f2d9a4a7f795"}]}}]}}',
          ],
          options: [
            {
              description: "A UUID which identifies the webhook.",
              in: "path",
              name: "webhook_id",
              required: true,
              type: "string",
            },
          ],
        },
      }),
    },
  },
  meta: {
    description: "Meta endpoints are used to get information about the API token.",
    commands: {
      identify: operation({
        call: sdk.getV2Self,
        ...{ body: "none", description: "Identify", example: [], options: [] },
      }),
    },
  },
};
