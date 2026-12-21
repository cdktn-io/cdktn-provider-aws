/**
 * Copyright IBM Corp. 2021, 2026
 * SPDX-License-Identifier: MPL-2.0
 */

// https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups
// generated from terraform resource schema

import { Construct } from 'constructs';
import * as cdktn from 'cdktn';

// Configuration

export interface DataAwsTimestreaminfluxdbDbBackupsConfig extends cdktn.TerraformMetaArguments {
  /**
  * The id of the DB instance or DB cluster to list backups for. If omitted, all backups in the account and Region are returned.
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#db_resource_id DataAwsTimestreaminfluxdbDbBackups#db_resource_id}
  */
  readonly dbResourceId?: string;
  /**
  * Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).
  *
  * Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#region DataAwsTimestreaminfluxdbDbBackups#region}
  */
  readonly region?: string;
}
export interface DataAwsTimestreaminfluxdbDbBackupsBackups {
}

export function dataAwsTimestreaminfluxdbDbBackupsBackupsToTerraform(struct?: DataAwsTimestreaminfluxdbDbBackupsBackups): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  return {
  }
}


export function dataAwsTimestreaminfluxdbDbBackupsBackupsToHclTerraform(struct?: DataAwsTimestreaminfluxdbDbBackupsBackups): any {
  if (!cdktn.canInspect(struct) || cdktn.Tokenization.isResolvable(struct)) { return struct; }
  if (cdktn.isComplexElement(struct)) {
    throw new Error("A complex element was used as configuration, this is not supported: https://cdktn.io/docs/concepts/resources#references");
  }
  const attrs = {
  };
  return attrs;
}

export class DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference extends cdktn.ComplexObject {
  private isEmptyObject = false;

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param complexObjectIndex the index of this item in the list
  * @param complexObjectIsFromSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  public constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, complexObjectIndex: number, complexObjectIsFromSet: boolean) {
    super(terraformResource, terraformAttribute, complexObjectIsFromSet, complexObjectIndex);
  }

  public get internalValue(): DataAwsTimestreaminfluxdbDbBackupsBackups | undefined {
    let hasAnyValues = this.isEmptyObject;
    const internalValueResult: any = {};
    return hasAnyValues ? internalValueResult : undefined;
  }

  public set internalValue(value: DataAwsTimestreaminfluxdbDbBackupsBackups | undefined) {
    if (value === undefined) {
      this.isEmptyObject = false;
    }
    else {
      this.isEmptyObject = Object.keys(value).length === 0;
    }
  }

  // arn - computed: true, optional: false, required: false
  public get arn() {
    return this.getStringAttribute('arn');
  }

  // created_at - computed: true, optional: false, required: false
  public get createdAt() {
    return this.getStringAttribute('created_at');
  }

  // db_resource_id - computed: true, optional: false, required: false
  public get dbResourceId() {
    return this.getStringAttribute('db_resource_id');
  }

  // deployment_type - computed: true, optional: false, required: false
  public get deploymentType() {
    return this.getStringAttribute('deployment_type');
  }

  // engine_type - computed: true, optional: false, required: false
  public get engineType() {
    return this.getStringAttribute('engine_type');
  }

  // expires_after - computed: true, optional: false, required: false
  public get expiresAfter() {
    return this.getStringAttribute('expires_after');
  }

  // id - computed: true, optional: false, required: false
  public get id() {
    return this.getStringAttribute('id');
  }

  // kms_key_id - computed: true, optional: false, required: false
  public get kmsKeyId() {
    return this.getStringAttribute('kms_key_id');
  }

  // name - computed: true, optional: false, required: false
  public get name() {
    return this.getStringAttribute('name');
  }

  // status - computed: true, optional: false, required: false
  public get status() {
    return this.getStringAttribute('status');
  }

  // type - computed: true, optional: false, required: false
  public get type() {
    return this.getStringAttribute('type');
  }
}

export class DataAwsTimestreaminfluxdbDbBackupsBackupsList extends cdktn.ComplexList {

  /**
  * @param terraformResource The parent resource
  * @param terraformAttribute The attribute on the parent resource this class is referencing
  * @param wrapsSet whether the list is wrapping a set (will add tolist() to be able to access an item via an index)
  */
  constructor(terraformResource: cdktn.IInterpolatingParent, terraformAttribute: string, wrapsSet: boolean) {
    super(terraformResource, terraformAttribute, wrapsSet);
  }

  /**
  * @param index the index of the item to return
  */
  public get(index: number): DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference {
    return new DataAwsTimestreaminfluxdbDbBackupsBackupsOutputReference(this.terraformResource, this.terraformAttribute, index, this.wrapsSet);
  }
}

/**
* Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups aws_timestreaminfluxdb_db_backups}
*/
export class DataAwsTimestreaminfluxdbDbBackups extends cdktn.TerraformDataSource {

  // =================
  // STATIC PROPERTIES
  // =================
  public static readonly tfResourceType = "aws_timestreaminfluxdb_db_backups";

  // ==============
  // STATIC Methods
  // ==============
  /**
  * Generates CDKTN code for importing a DataAwsTimestreaminfluxdbDbBackups resource upon running "cdktn plan <stack-name>"
  * @param scope The scope in which to define this construct
  * @param importToId The construct id used in the generated config for the DataAwsTimestreaminfluxdbDbBackups to import
  * @param importFromId The id of the existing DataAwsTimestreaminfluxdbDbBackups that should be imported. Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups#import import section} in the documentation of this resource for the id to use
  * @param provider? Optional instance of the provider where the DataAwsTimestreaminfluxdbDbBackups to import is found
  */
  public static generateConfigForImport(scope: Construct, importToId: string, importFromId: string, provider?: cdktn.TerraformProvider) {
        return new cdktn.ImportableResource(scope, importToId, { terraformResourceType: "aws_timestreaminfluxdb_db_backups", importId: importFromId, provider });
      }

  // ===========
  // INITIALIZER
  // ===========

  /**
  * Create a new {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/data-sources/timestreaminfluxdb_db_backups aws_timestreaminfluxdb_db_backups} Data Source
  *
  * @param scope The scope in which to define this construct
  * @param id The scoped construct ID. Must be unique amongst siblings in the same scope
  * @param options DataAwsTimestreaminfluxdbDbBackupsConfig = {}
  */
  public constructor(scope: Construct, id: string, config: DataAwsTimestreaminfluxdbDbBackupsConfig = {}) {
    super(scope, id, {
      terraformResourceType: 'aws_timestreaminfluxdb_db_backups',
      terraformGeneratorMetadata: {
        providerName: 'aws',
        providerVersion: '6.75.0',
        providerVersionConstraint: '~> 6.0'
      },
      provider: config.provider,
      dependsOn: config.dependsOn,
      count: config.count,
      lifecycle: config.lifecycle,
      provisioners: config.provisioners,
      connection: config.connection,
      forEach: config.forEach
    });
    this._dbResourceId = config.dbResourceId;
    this._region = config.region;
  }

  // ==========
  // ATTRIBUTES
  // ==========

  // backups - computed: true, optional: false, required: false
  private _backups = new DataAwsTimestreaminfluxdbDbBackupsBackupsList(this, "backups", false);
  public get backups() {
    return this._backups;
  }

  // db_resource_id - computed: false, optional: true, required: false
  private _dbResourceId?: string; 
  public get dbResourceId() {
    return this.getStringAttribute('db_resource_id');
  }
  public set dbResourceId(value: string) {
    this._dbResourceId = value;
  }
  public resetDbResourceId() {
    this._dbResourceId = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get dbResourceIdInput() {
    return this._dbResourceId;
  }

  // region - computed: true, optional: true, required: false
  private _region?: string; 
  public get region() {
    return this.getStringAttribute('region');
  }
  public set region(value: string) {
    this._region = value;
  }
  public resetRegion() {
    this._region = undefined;
  }
  // Temporarily expose input value. Use with caution.
  public get regionInput() {
    return this._region;
  }

  // =========
  // SYNTHESIS
  // =========

  protected synthesizeAttributes(): { [name: string]: any } {
    return {
      db_resource_id: cdktn.stringToTerraform(this._dbResourceId),
      region: cdktn.stringToTerraform(this._region),
    };
  }

  protected synthesizeHclAttributes(): { [name: string]: any } {
    const attrs = {
      db_resource_id: {
        value: cdktn.stringToHclTerraform(this._dbResourceId),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
      region: {
        value: cdktn.stringToHclTerraform(this._region),
        isBlock: false,
        type: "simple",
        storageClassType: "string",
      },
    };

    // remove undefined attributes
    return Object.fromEntries(Object.entries(attrs).filter(([_, value]) => value !== undefined && value.value !== undefined ))
  }
}
